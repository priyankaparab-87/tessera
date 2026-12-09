"""Build the Tessera docs site.

Reads  dist/tokens.json, dist/bundle.*, dist/index.d.ts, docs/README.md, docs/components/*
Writes dist/tokens.css (generated from tokens.json) and the static site in site/.

Run from the repo root:  python3 scripts/build.py
No dependencies beyond the Python 3 standard library.
"""
import html, json, os, re, shutil, subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST = os.path.join(ROOT, 'dist')
DOCS = os.path.join(ROOT, 'docs')
SITE = os.path.join(ROOT, 'site')

# Links shown in the site header and footer. Leave a value empty to hide it.
REPO_URL = 'https://github.com/priyankaparab-87/tessera'
FIGMA_URL = 'https://www.figma.com/community/file/1704195448507830727/tessera'
AUTHOR_URL = 'https://priyanka-personal-portfolio.pages.dev/'

REACT = 'https://cdn.jsdelivr.net/npm/react@18.3.1/umd/react.production.min.js'
REACT_DOM = 'https://cdn.jsdelivr.net/npm/react-dom@18.3.1/umd/react-dom.production.min.js'

GROUP_ORDER = ['Foundations', 'Actions', 'Forms', 'Overlays', 'Feedback', 'Navigation',
               'App chrome', 'Data display', 'Layout', 'Patterns']

esc = html.escape
SEARCH_TEXT = {}  # component name -> extra words the sidebar search matches (group and summary)


# --------------------------------------------------------------------------- tokens.css
def css_value(v):
    if isinstance(v, str):
        return re.sub(r'\{([A-Za-z0-9_.-]+)\}', r'var(--\1)', v)
    return str(v)


def build_tokens_css(t):
    themes = [th['id'] for th in t['color']['themes']]
    first, rest = themes[0], themes[1:]
    themed = [x for x in t['color']['tokens']] + t.get('shadow', {}).get('tokens', [])
    out = ['/* Tessera — generated from tokens.json by scripts/build.py. Do not edit by hand. */']
    out.append(':root, [data-theme="%s"] {' % first)
    for tok in themed:
        v = tok['value'] if isinstance(tok['value'], dict) else {first: tok['value']}
        note = (' /* %s */' % tok['usage']) if tok.get('usage') else ''
        out.append('  --%s: %s;%s' % (tok['name'], css_value(v[first]), note))
    out.append('}')
    for th in rest:
        out.append('[data-theme="%s"] {' % th)
        for tok in themed:
            v = tok['value']
            if isinstance(v, dict) and th in v:
                out.append('  --%s: %s;' % (tok['name'], css_value(v[th])))
        out.append('}')
    out.append(':root {')
    for fam in ('spacing', 'radius', 'size'):
        for tok in t.get(fam, {}).get('tokens', []):
            note = (' /* %s */' % tok['usage']) if tok.get('usage') else ''
            out.append('  --%s: %s;%s' % (tok['name'], tok['value'], note))
    fams = t['type']['families']
    for name, stack in fams.items():
        out.append('  --font-%s: %s;' % (name, stack))
    classes = []
    for g in t['type']['groups']:
        for s in g['styles']:
            fam = s.get('family') or g['family']
            if fam not in fams:
                fam = g['family']
            w = s.get('fontWeight', 400)
            note = (' /* %s */' % s['usage']) if s.get('usage') else ''
            out.append('  --text-%s: %s %s/%s var(--font-%s);%s' % (s['name'], w, s['fontSize'], s['lineHeight'], fam, note))
            rule = ['.%s {' % s['name'], '  font-family: var(--font-%s);' % fam,
                    '  font-size: %s;' % s['fontSize'], '  line-height: %s;' % s['lineHeight'],
                    '  font-weight: %s;' % w, '  letter-spacing: %s;' % (s.get('letterSpacing') or '0')]
            if g['family'] == 'numeric':
                rule.append('  font-variant-numeric: tabular-nums;')
            rule.append('}')
            classes.append('\n'.join(rule))
    out.append('}')
    return '\n'.join(out + classes) + '\n'


# --------------------------------------------------------------------------- markdown
def inline(s):
    m = re.search(r'\[([^\]]+)\]\(([^)\s]+)\)', s)
    if m:
        return inline(s[:m.start()]) + '<a href="%s">%s</a>' % (esc(m.group(2)), inline(m.group(1))) + inline(s[m.end():])
    parts = re.split(r'(`[^`]+`)', s)
    res = []
    for p in parts:
        if p.startswith('`') and p.endswith('`') and len(p) > 1:
            res.append('<code>%s</code>' % esc(p[1:-1]))
            continue
        p = esc(p, quote=False)
        p = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', p)
        p = re.sub(r'(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])', r'<em>\1</em>', p)
        res.append(p)
    return ''.join(res)


def slug(s):
    return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')


def md(text, shift=0):
    """Small Markdown renderer for the docs: headings, paragraphs, nested lists, tables, code, hr."""
    lines = text.split('\n')
    out, i = [], 0

    def list_block(i):
        stack = []  # (indent, tag)
        buf = []
        while i < len(lines):
            m = re.match(r'^(\s*)([-*]|\d+\.)\s+(.*)$', lines[i])
            if not m:
                if lines[i].strip() == '':
                    break
                if stack and lines[i].startswith('  '):  # continuation line
                    buf[-1] = buf[-1][:-5] + ' ' + inline(lines[i].strip()) + '</li>'
                    i += 1
                    continue
                break
            ind, mark, body = len(m.group(1)), m.group(2), m.group(3)
            tag = 'ol' if mark[0].isdigit() else 'ul'
            if not stack or ind > stack[-1][0]:
                if stack:
                    buf[-1] = buf[-1][:-5]  # reopen parent li
                stack.append((ind, tag))
                buf.append('<%s>' % tag)
            else:
                while stack and ind < stack[-1][0]:
                    buf.append('</%s></li>' % stack.pop()[1])
            buf.append('<li>%s</li>' % inline(body))
            i += 1
        while stack:
            t = stack.pop()[1]
            buf.append('</%s>' % t + ('</li>' if stack else ''))
        return i, ''.join(buf)

    while i < len(lines):
        ln = lines[i]
        if not ln.strip():
            i += 1
            continue
        if ln.startswith('<!--'):
            while i < len(lines) and '-->' not in lines[i]:
                i += 1
            i += 1
            continue
        m = re.match(r'^(#{1,6})\s+(.*)$', ln)
        if m:
            lvl = min(6, len(m.group(1)) + shift)
            out.append('<h%d id="%s">%s</h%d>' % (lvl, slug(m.group(2)), inline(m.group(2)), lvl))
            i += 1
            continue
        if ln.strip() == '---':
            out.append('<hr>')
            i += 1
            continue
        if ln.startswith('```'):
            lang = ln[3:].strip()
            i += 1
            code = []
            while i < len(lines) and not lines[i].startswith('```'):
                code.append(lines[i])
                i += 1
            i += 1
            out.append('<pre class="code" data-lang="%s"><code>%s</code></pre>' % (esc(lang), esc('\n'.join(code))))
            continue
        if ln.lstrip().startswith('|'):
            rows = []
            while i < len(lines) and lines[i].lstrip().startswith('|'):
                rows.append(lines[i].strip())
                i += 1

            def cells(r):
                r = r.strip('|')
                return [c.strip().replace('\\|', '|') for c in re.split(r'(?<!\\)\|', r)]
            head = cells(rows[0])
            body = [cells(r) for r in rows[2:]]
            t = ['<div class="table-wrap"><table><thead><tr>']
            t += ['<th>%s</th>' % inline(c) for c in head]
            t.append('</tr></thead><tbody>')
            for r in body:
                t.append('<tr>' + ''.join('<td>%s</td>' % inline(c) for c in r) + '</tr>')
            t.append('</tbody></table></div>')
            out.append(''.join(t))
            continue
        if re.match(r'^\s*([-*]|\d+\.)\s+', ln):
            i, block = list_block(i)
            out.append(block)
            continue
        para = []
        while i < len(lines) and lines[i].strip() and not re.match(r'^(#{1,6}\s|```|\||\s*([-*]|\d+\.)\s)', lines[i]):
            para.append(lines[i].strip())
            i += 1
        out.append('<p>%s</p>' % inline(' '.join(para)))
    return '\n'.join(out)


def split_sections(text, level=2):
    """Split markdown into (title, body) pairs at the given heading level."""
    pat = re.compile(r'^%s\s+(.*)$' % ('#' * level), re.M)
    pos = [(m.start(), m.group(1)) for m in pat.finditer(text)]
    intro = text[:pos[0][0]] if pos else text
    secs = []
    for k, (start, title) in enumerate(pos):
        end = pos[k + 1][0] if k + 1 < len(pos) else len(text)
        secs.append((title, text[start:end]))
    return intro, secs


# --------------------------------------------------------------------------- components
def read_components():
    comps = {}
    for name in sorted(os.listdir(os.path.join(DOCS, 'components'))):
        d = os.path.join(DOCS, 'components', name)
        if not os.path.isdir(d) or name == 'Cover':
            continue
        prev = open(os.path.join(d, 'preview.html')).read()
        card = re.match(r'<!--\s*@dsCard(.*?)-->', prev)
        attrs = {k: a or b for k, a, b in re.findall(r'(\w+)=(?:"([^"]*)"|(\S+))', card.group(1))}
        readme = open(os.path.join(d, 'README.md')).read() if os.path.exists(os.path.join(d, 'README.md')) else ''
        body = re.sub(r'^#\s+.*\n', '', readme, count=1).strip()
        first_para = body.split('\n\n')[0].strip()
        summary = re.split(r'(?<=[.!?])\s', first_para)[0]
        comps[name] = dict(name=name, group=attrs.get('group', 'Foundations'), height=int(attrs.get('height', 240)),
                           page=attrs.get('page') == 'true', preview=prev[card.end():].strip(),
                           readme=body, summary=summary)
    return comps


def order_components(comps, readme):
    order = []
    m = re.search(r'^## Components\n(.*?)\n\n', readme, re.S | re.M)
    if m:
        for line in m.group(1).split('\n'):
            for n in re.findall(r'[A-Z][A-Za-z]+', line.split(':', 1)[-1]):
                if n in comps and n not in order:
                    order.append(n)
    for n in ['Icon', 'Themes']:
        if n in comps and n not in order:
            order.insert(0, n)
    order += [n for n in sorted(comps) if n not in order]
    groups = []
    for g in GROUP_ORDER + sorted({c['group'] for c in comps.values()} - set(GROUP_ORDER)):
        items = [n for n in order if comps[n]['group'] == g]
        if g == 'Foundations':
            items = sorted(items, key=lambda n: n != 'Themes')
        if items:
            groups.append((g, items))
    return groups


def parse_props(dts):
    props = {}
    for m in re.finditer(r'export interface (\w+?)Props\s*\{', dts):
        i, depth = m.end(), 1
        while depth:
            depth += {'{': 1, '}': -1}.get(dts[i], 0)
            i += 1
        body = dts[m.end():i - 1]
        items, cur, d = [], '', 0
        for ch in body:
            if ch in '{([<':
                d += 1
            elif ch in '})]>':
                d -= 1
            if ch == ';' and d == 0:
                items.append(cur)
                cur = ''
            else:
                cur += ch
        items.append(cur)
        rows = []
        for it in items:
            it = it.strip()
            mm = re.match(r'^(\w+)(\??):\s*(.*)$', it, re.S)
            if mm and mm.group(1) not in ('className', 'style'):
                rows.append((mm.group(1), mm.group(2) != '?', ' '.join(mm.group(3).split())))
        props[m.group(1)] = rows
    return props


# --------------------------------------------------------------------------- page chrome
MARK = ('<svg class="mark" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">'
        '<rect x="1" y="1" width="8" height="8" rx="2"/><rect x="11" y="1" width="8" height="8" rx="2"/>'
        '<rect x="1" y="11" width="8" height="8" rx="2"/><rect x="11" y="11" width="8" height="8" rx="2"/></svg>')

THEME_BOOT = """<script>(function(){var r=document.documentElement;try{var m=localStorage.getItem('tessera-docs:mode');var t=JSON.parse(localStorage.getItem('tessera:theme')||'null')||{};
r.setAttribute('data-theme',m||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
r.setAttribute('data-accent',t.accent||'indigo');r.setAttribute('data-font',t.font||'geist');}catch(e){r.setAttribute('data-theme','light');}
window.addEventListener('message',function(e){var d=e.data&&e.data.tesseraTheme;if(!d||e.origin!==location.origin)return;['theme','accent','font'].forEach(function(k){if(d[k])r.setAttribute('data-'+k,d[k]);});});})();</script>"""


def page(title, body, prefix, active, nav, description=''):
    def link(href, label, key):
        cur = ' aria-current="page"' if key == active else ''
        return '<a href="%s%s"%s>%s</a>' % (prefix, href, cur, esc(label))
    search = ('<div class="side-search" role="search">'
              '<label class="ts-sr" for="side-q">Search components</label>'
              '<div class="ts-input ts-input--sm"><svg class="side-search__icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>'
              '<input id="side-q" type="search" placeholder="Search components" autocomplete="off" spellcheck="false" aria-controls="side" aria-describedby="side-q-status">'
              '<kbd class="side-search__key" aria-hidden="true">/</kbd></div>'
              '<p id="side-q-status" class="side-search__status" aria-live="polite"></p></div>')
    side = [search, '<nav class="side" aria-label="Docs">',
            '<div class="side-group">', link('index.html', 'Overview', 'overview'),
            link('developers.html', 'For developers', 'developers'),
            link('designers.html', 'For designers', 'designers'),
            link('foundations.html', 'Foundations', 'foundations'),
            link('tokens.html', 'Tokens', 'tokens'),
            link('components/index.html', 'Components', 'components'),
            link('changelog.html', 'Changelog', 'changelog'), '</div>']
    for g, items in nav:
        side.append('<div class="side-group"><p class="side-label">%s</p>' % esc(g))
        side += [link('components/%s.html' % n, n, n).replace('<a ', '<a data-k="%s" ' % esc((n + ' ' + g + ' ' + SEARCH_TEXT.get(n, '')).lower()), 1) for n in items]
        side.append('</div>')
    side.append('</nav>')
    links = []
    if FIGMA_URL:
        links.append('<a class="hdr-link" href="%s">Figma</a>' % FIGMA_URL)
    if REPO_URL:
        links.append('<a class="hdr-link" href="%s">GitHub</a>' % REPO_URL)
    foot = ['Tessera is designed and built by ',
            ('<a href="%s">Priyanka Parab</a>' % AUTHOR_URL) if AUTHOR_URL else 'Priyanka Parab',
            '. ', ('<a href="%s">Open source</a>' % REPO_URL) if REPO_URL else 'Open source', ' under the MIT licence.']
    return """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
{boot}
<link rel="icon" href="{p}favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="{p}tessera/tokens.css">
<link rel="stylesheet" href="{p}tessera/bundle.css">
<link rel="stylesheet" href="{p}assets/docs.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="hdr">
  <button class="menu-btn" type="button" aria-expanded="false" aria-controls="side">Menu</button>
  <a class="brand" href="{p}index.html">{mark}<span>Tessera</span></a>
  <div class="hdr-tools">
    <label class="ctl"><span class="vh">Mode</span><select data-theme-ctl="theme"><option value="light">Light</option><option value="dark">Dark</option></select></label>
    <label class="ctl"><span class="vh">Accent</span><select data-theme-ctl="accent"><option value="indigo">Indigo</option><option value="cobalt">Cobalt</option><option value="teal">Teal</option><option value="graphite">Graphite</option></select></label>
    <label class="ctl"><span class="vh">Typeface</span><select data-theme-ctl="font"><option value="geist">Geist</option><option value="plex">IBM Plex</option><option value="inter">Inter</option><option value="system">System UI</option></select></label>
    {links}
  </div>
</header>
<div class="frame">
<div class="side-wrap" id="side">{side}</div>
<main id="main" class="main">
{body}
<footer class="foot">{foot}</footer>
</main>
</div>
<script src="{p}assets/docs.js"></script>
</body>
</html>
""".format(title=esc(title), desc=esc(description), boot=THEME_BOOT, p=prefix, mark=MARK,
           links=''.join(links), side=''.join(side), body=body, foot=''.join(foot))


def preview_doc(c, prefix='../'):
    return """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>{name} preview · Tessera</title>
{boot}
<link rel="stylesheet" href="{p}tessera/tokens.css">
<link rel="stylesheet" href="{p}tessera/bundle.css">
<style>html,body{{margin:0;background:var(--surface);color:var(--text);font:var(--text-ui);font-family:var(--font-sans)}}</style>
<script src="{react}"></script>
<script src="{react_dom}"></script>
<script src="{p}tessera/bundle.js"></script>
</head>
{body}
""".format(name=esc(c['name']), boot=THEME_BOOT, p=prefix, react=REACT, react_dom=REACT_DOM,
           body=strip_doc(c['preview']))


def load_examples():
    """docs/components/<Comp>/examples.jsx, compiled by scripts/examples.mjs (needs Node and esbuild)."""
    try:
        out = subprocess.run(['node', os.path.join(ROOT, 'scripts', 'examples.mjs')], capture_output=True, text=True, check=True)
    except (OSError, subprocess.CalledProcessError) as e:
        raise SystemExit('Could not compile examples (run npm install first): %s' % getattr(e, 'stderr', e))
    return json.loads(out.stdout)


def example_doc(c, ex, names, prefix='../../'):
    """One live example on its own page: the stage the docs page shows in an auto-sized frame."""
    scope = 'var T = window.Tessera, %s;' % ', '.join('%s = T.%s' % (n, n) for n in names)
    style = ('html,body{margin:0;background:var(--surface);color:var(--text);font:var(--text-ui);font-family:var(--font-sans)}'
             '.ex-root{box-sizing:border-box;padding:32px 24px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:center}'
             '.ex-root.is-start{justify-content:flex-start}'
             '.ex-root.is-tall{align-content:flex-start;align-items:flex-start}'
             '.ex-root.is-stretch,.ex-root.is-width{flex-direction:column;flex-wrap:nowrap;align-items:stretch;justify-content:flex-start}'
             '.ex-root.is-width>*{width:100%;max-width:var(--ex-w);margin-left:auto;margin-right:auto;box-sizing:border-box}')
    root_cls = {'stretch': ' is-stretch', 'start': ' is-start'}.get(ex['align'], '')
    css = []
    if ex.get('width'):
        root_cls += ' is-width'
        css.append('--ex-w:%dpx' % ex['width'])
    if ex.get('height'):
        root_cls += ' is-tall'
        css.append('min-height:%dpx' % ex['height'])
    min_h = ' style="%s"' % ';'.join(css) if css else ''
    return """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>{name}: {title} · Tessera</title>
{boot}
<link rel="stylesheet" href="{p}tessera/tokens.css">
<link rel="stylesheet" href="{p}tessera/bundle.css">
<style>{style}</style>
<script src="{react}"></script>
<script src="{react_dom}"></script>
<script src="{p}tessera/bundle.js"></script>
</head>
<body>
<div id="root" class="ex-root{cls}"{minh}></div>
<script>
{scope}
{js}
ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(__Example));
</script>
</body>
</html>
""".format(name=esc(c['name']), title=esc(ex['title']), boot=THEME_BOOT, p=prefix, style=style, react=REACT,
           react_dom=REACT_DOM, cls=root_cls, minh=min_h, scope=scope, js=ex['js'])


def stage(c, ex, prefix, hero=False):
    """An example as the docs page shows it: the live frame, then a bar to show or copy its code."""
    src = '%spreviews/%s/%s.html' % (prefix, c['name'], ex['id'])
    h = ex.get('height') or 96
    return ('<figure class="ex-stage%s"><iframe src="%s" title="%s: %s" data-autoheight loading="%s" style="height:%dpx"></iframe>'
            '<figcaption class="ex-bar"><button type="button" class="ex-btn" data-ex-toggle aria-expanded="false">Show code</button>'
            '<button type="button" class="ex-btn" data-ex-copy>Copy</button><a class="ex-btn" href="%s">Open</a></figcaption>'
            '<pre class="code ex-code" hidden><code>%s</code></pre></figure>'
            % (' is-hero' if hero else '', src, esc(c['name']), esc(ex['title']), 'eager' if hero else 'lazy', h + 64, src, esc(ex['code'])))


def guidance(readme):
    """Split a component README: the lede, usage notes, and its When to use / Use something else / Do / Don't sections."""
    head, secs = split_sections(readme)
    paras = head.strip().split('\n\n')
    lede, notes = paras[0], '\n\n'.join(paras[1:])
    m = re.search(r'^\s*(?:[-*]|\d+\.)\s', lede, re.M)
    if m and m.start() > 0:  # a list straight under the first sentence belongs to the notes
        lede, notes = lede[:m.start()].rstrip(), (lede[m.start():] + ('\n\n' + notes if notes else '')).strip()
    sec = {name: body.split('\n', 1)[1] if '\n' in body else '' for name, body in secs}
    return lede, notes, sec


def strip_doc(s):
    """Keep a preview's own <style> and <body> contents; drop its doctype/head shell."""
    styles = ''.join(re.findall(r'<style[^>]*>.*?</style>', s, re.S))
    m = re.search(r'<body[^>]*>(.*)</body>', s, re.S)
    body = m.group(1) if m else s
    return '<body>\n%s\n%s\n</body>\n</html>' % (styles, body.strip())


def frame(c, prefix):
    return ('<div class="preview"><iframe data-autoheight src="%spreviews/%s.html" title="%s live preview" '
            'style="height:%dpx"></iframe><a class="preview-open" href="%spreviews/%s.html">Open preview on its own</a></div>'
            % (prefix, c['name'], esc(c['name']), c['height'], prefix, c['name']))


# --------------------------------------------------------------------------- pages
def swatch_rows(tokens, theme_ids, lookup):
    def res(x, th):
        m = re.fullmatch(r'\{([A-Za-z0-9_.-]+)\}', x or '')
        if not m:
            return x
        ref = lookup.get(m.group(1), {})
        return res(ref.get(th, ref.get(theme_ids[0], x)), th)
    rows = []
    for t in tokens:
        v = t['value'] if isinstance(t['value'], dict) else {theme_ids[0]: t['value']}
        light = res(v.get(theme_ids[0], ''), theme_ids[0])
        dark = res(v.get(theme_ids[1], v.get(theme_ids[0], '')), theme_ids[1]) if len(theme_ids) > 1 else ''
        rows.append('<tr><td><span class="sw" style="background:var(--%s)"></span><code>%s</code></td>'
                    '<td class="val"><code>%s</code></td><td class="val"><code>%s</code></td><td>%s</td></tr>'
                    % (t['name'], t['name'], esc(light), esc(dark), esc(t.get('usage', ''))))
    return rows


def tokens_page(t):
    ids = [th['id'] for th in t['color']['themes']]
    colors = t['color']['tokens']
    prim = [c for c in colors if re.match(r'^(gray|indigo|sky|green|amber|red|violet)-\d+$', c['name'])]
    sem = [c for c in colors if c not in prim]
    out = ['<h1 class="title-1">Tokens</h1>',
           '<p class="lede">Every value Tessera uses, as CSS variables in <code>tokens.css</code>. '
           'Swatches follow the mode and accent you pick in the header. Source: <code>tokens.json</code>.</p>',
           '<h2 id="semantic-colour">Semantic colour</h2>',
           '<p>Use these in product UI. They switch with <code>data-theme</code> and the accent options.</p>',
           '<div class="table-wrap"><table class="tok"><thead><tr><th>Token</th><th>Light</th><th>Dark</th><th>Usage</th></tr></thead><tbody>']
    lookup = {c['name']: (c['value'] if isinstance(c['value'], dict) else {ids[0]: c['value']}) for c in colors}
    out += swatch_rows(sem, ids, lookup)
    out.append('</tbody></table></div>')
    out.append('<h2 id="palette">Palette</h2><p>Ramps the semantic tokens point to. Reach for a semantic token first.</p><div class="ramps">')
    for ramp in ['gray', 'indigo', 'sky', 'green', 'amber', 'red', 'violet']:
        steps = [c for c in prim if c['name'].startswith(ramp + '-')]
        out.append('<div class="ramp"><p class="small-strong">%s</p>' % ramp)
        for c in steps:
            v = c['value'] if isinstance(c['value'], str) else c['value'][ids[0]]
            out.append('<div class="chip"><span class="sw lg" style="background:var(--%s)"></span><span><code>%s</code><br><span class="muted">%s</span></span></div>'
                       % (c['name'], c['name'], esc(v)))
        out.append('</div>')
    out.append('</div>')
    out.append('<h2 id="type">Type</h2><div class="table-wrap"><table class="tok"><thead><tr><th>Style</th><th>Size / line</th><th>Weight</th><th>Usage</th></tr></thead><tbody>')
    for g in t['type']['groups']:
        for s in g['styles']:
            if not s.get('usage'):
                continue
            sample = s.get('sample') or s['name']
            out.append('<tr><td><div class="%s">%s</div><code>%s</code></td><td><code>%s / %s</code></td><td><code>%s</code></td><td>%s</td></tr>'
                       % (s['name'], esc(sample), s['name'], s['fontSize'], s['lineHeight'], s.get('fontWeight', 400), esc(s['usage'])))
    out.append('</tbody></table></div>')
    for fam, title, demo in [('spacing', 'Spacing', 'space'), ('radius', 'Radius', 'radius'), ('shadow', 'Shadow', 'shadow'), ('size', 'Size', 'size')]:
        toks = t.get(fam, {}).get('tokens', [])
        out.append('<h2 id="%s">%s</h2><div class="table-wrap"><table class="tok"><thead><tr><th>Token</th><th>Value</th><th>Usage</th></tr></thead><tbody>' % (fam, title))
        for k in toks:
            v = k['value'] if isinstance(k['value'], str) else k['value'][ids[0]]
            if demo == 'space':
                vis = '<span class="bar" style="width:var(--%s)"></span>' % k['name']
            elif demo == 'radius':
                vis = '<span class="rad" style="border-radius:var(--%s)"></span>' % k['name']
            elif demo == 'shadow':
                vis = '<span class="shd" style="box-shadow:var(--%s)"></span>' % k['name']
            else:
                vis = ''
            out.append('<tr><td>%s<code>%s</code></td><td><code>%s</code></td><td>%s</td></tr>' % (vis, k['name'], esc(v), esc(k.get('usage', ''))))
        out.append('</tbody></table></div>')
    return '\n'.join(out)


def changelog_page(src):
    """docs/changelog.md → a timeline: one block per week (## heading), one card per component or area (### heading)."""
    title = re.match(r'#\s+(.*)', src).group(1)
    body = re.sub(r'^#\s+.*\n', '', src, count=1)
    intro, days = split_sections(body)
    out = ['<h1 class="title-1">%s</h1>' % esc(title), '<div class="doc">%s</div>' % md(intro)]
    toc = []
    tl = ['<ol class="changelog">']
    for date, text in days:
        toc.append('<a href="#%s">%s</a>' % (slug(date), esc(date)))
        tl.append('<li class="cl-day" id="%s"><h2 class="cl-date title-4">%s</h2><div class="cl-entries">' % (slug(date), esc(date)))
        _, entries = split_sections(text, 3)
        for name, ebody in entries:
            tl.append('<article class="cl-entry" id="%s"><h3 class="cl-title title-4">%s</h3><div class="doc">%s</div></article>' % (slug(date + ' ' + name), inline(name), md(ebody.split('\n', 1)[1] if '\n' in ebody else '')))
        tl.append('</div></li>')
    tl.append('</ol>')
    out.insert(1, '<nav class="toc" aria-label="Weeks">%s</nav>' % ''.join(toc))
    return '\n'.join(out + tl)


def component_page(c, props, nav_pos, examples=None):
    prev_n, next_n = nav_pos
    body = ['<p class="eyebrow">%s</p>' % esc(c['group']),
            '<h1 class="title-1">%s</h1>' % esc(c['name'])]
    if not examples:
        body.append(frame(c, '../'))
        body.append('<div class="doc">%s</div>' % md(c['readme'], shift=0))
    else:
        lede, notes, sec = guidance(c['readme'])
        toc = [('examples', 'Examples')] if len(examples) > 1 else []
        body.append('<p class="lede">%s</p>' % inline(lede))
        body.append(stage(c, examples[0], '../', hero=True))
        if len(examples) > 1:
            body.append('<h2 id="examples">Examples</h2>')
            for ex in examples[1:]:
                body.append('<section class="ex" id="ex-%s"><h3 class="title-4">%s</h3>%s%s</section>' % (
                    ex['id'], esc(ex['title']), '<p class="muted">%s</p>' % inline(ex['desc']) if ex['desc'] else '', stage(c, ex, '../')))
        body.append('<h2 id="guidelines">Guidelines</h2>')
        toc.append(('guidelines', 'Guidelines'))
        if notes.strip():
            body.append('<div class="doc">%s</div>' % md(notes, shift=0))
        use, instead = sec.get('When to use', '').strip(), sec.get('Use something else', '').strip()
        if use or instead:
            body.append('<div class="use-grid">%s%s</div>' % (
                '<div class="use-card"><h3 class="title-4">When to use</h3>%s</div>' % md(use) if use else '',
                '<div class="use-card"><h3 class="title-4">Use something else</h3>%s</div>' % md(instead) if instead else ''))
        do, dont = sec.get('Do', '').strip(), sec.get("Don't", '').strip()
        if do or dont:
            body.append('<div class="dd-grid">%s%s</div>' % (
                '<div class="dd is-do"><h3 class="title-4">Do</h3>%s</div>' % md(do) if do else '',
                '<div class="dd is-dont"><h3 class="title-4">Don\'t</h3>%s</div>' % md(dont) if dont else ''))
    rows = props.get(c['name'])
    if rows:
        body.append('<h2 id="props">Props</h2><div class="table-wrap"><table class="props"><thead><tr><th>Prop</th><th>Type</th></tr></thead><tbody>')
        for n, req, typ in rows:
            body.append('<tr><td><code>%s</code>%s</td><td><code>%s</code></td></tr>' % (n, ' <span class="req">required</span>' if req else '', esc(typ)))
        body.append('</tbody></table></div>')
    if not c['page']:
        body.append('<h2 id="use">Import</h2><pre class="code"><code>%s</code></pre>' %
                    esc("import 'tessera-design-system/styles.css';\nimport { %s } from 'tessera-design-system';" % c['name']))
    if examples:
        links = [('examples', 'Examples')] if len(examples) > 1 else []
        links += [('ex-' + e['id'], e['title']) for e in examples[1:]]
        links += [('guidelines', 'Guidelines')] + ([('props', 'Props')] if rows else []) + ([('use', 'Import')] if not c['page'] else [])
        nav_html = '<nav class="toc onpage" aria-label="On this page"><p class="onpage-label">On this page</p>%s</nav>' % ''.join(
            '<a href="#%s"%s>%s</a>' % (a, ' class="sub"' if a.startswith('ex-') else '', esc(l)) for a, l in links)
        body[2:] = ['<div class="with-rail">%s<div class="page-col">%s</div></div>' % (nav_html, '\n'.join(body[2:]))]
    pn = []
    if prev_n:
        pn.append('<a class="pn prev" href="%s.html"><span class="muted">Previous</span>%s</a>' % (prev_n, prev_n))
    if next_n:
        pn.append('<a class="pn next" href="%s.html"><span class="muted">Next</span>%s</a>' % (next_n, next_n))
    body.append('<div class="pager">%s</div>' % ''.join(pn))
    return '\n'.join(body)


def main():
    tokens = json.load(open(os.path.join(DIST, 'tokens.json')))
    open(os.path.join(DIST, 'tokens.css'), 'w').write(build_tokens_css(tokens))
    import package  # dist/index.js, index.cjs and styles.css for npm
    package.main()

    readme = open(os.path.join(DOCS, 'README.md')).read()
    comps = read_components()
    SEARCH_TEXT.update({n: c['summary'] for n, c in comps.items()})
    nav = order_components(comps, readme)
    flat = [n for _, items in nav for n in items]
    props = parse_props(open(os.path.join(DIST, 'index.d.ts')).read())

    shutil.rmtree(SITE, ignore_errors=True)
    for d in ['tessera', 'previews', 'components', 'assets']:
        os.makedirs(os.path.join(SITE, d))
    for f in ['tokens.css', 'tokens.json', 'bundle.css', 'bundle.js', 'index.d.ts']:
        shutil.copy(os.path.join(DIST, f), os.path.join(SITE, 'tessera', f))
    for f in os.listdir(os.path.join(ROOT, 'scripts', 'site-assets')):
        src = os.path.join(ROOT, 'scripts', 'site-assets', f)
        dst = os.path.join(SITE, f if f in ('favicon.svg', '_headers') else os.path.join('assets', f))
        shutil.copy(src, dst)

    def write(path, s):
        open(os.path.join(SITE, path), 'w').write(s)

    intro, secs = split_sections(readme)
    sec = dict(secs)

    # Overview
    cover = open(os.path.join(DOCS, 'components', 'Cover', 'preview.html')).read()
    svg = re.search(r'<svg.*?</svg>', cover, re.S).group(0)
    svg = re.sub(r'<!--.*?-->', '', svg, flags=re.S)
    svg = svg.replace('width="960" height="288"', 'preserveAspectRatio="xMaxYMid meet"')
    tagline = re.search(r'<p class="tag">(.*?)</p>', cover).group(1)
    n_comp = len([n for n in flat if not comps[n]['page']])
    overview = """
<section class="cover">{svg}<div class="cover-words"><h1 class="cover-name">Tessera</h1><p class="cover-tag">{tag}</p></div></section>
<div class="doc">{intro}</div>
<div class="cards">
  <a class="card" href="developers.html"><span class="title-4">For developers</span><span class="muted">Install, mount components, type and theme them.</span></a>
  <a class="card" href="designers.html"><span class="title-4">For designers</span><span class="muted">Get the Figma library, pick a theme, hand off.</span></a>
  <a class="card" href="foundations.html"><span class="title-4">Foundations</span><span class="muted">Content, colour, type, space, states and icons.</span></a>
  <a class="card" href="tokens.html"><span class="title-4">Tokens</span><span class="muted">Every colour, type style, space, radius and shadow.</span></a>
  <a class="card" href="components/index.html"><span class="title-4">{n} components</span><span class="muted">Live previews with when to use, do and don't.</span></a>
  <a class="card" href="components/Themes.html"><span class="title-4">Themes</span><span class="muted">Four accents and four typefaces, light and dark, all WCAG AA.</span></a>
  <a class="card" href="changelog.html"><span class="title-4">Changelog</span><span class="muted">What changed each week.</span></a>
</div>
""".format(svg=svg, tag=tagline, intro=md(intro), n=n_comp)
    write('index.html', page('Tessera — a design system for internal tools', overview, '', 'overview', nav, tagline))

    # Guides for developers and designers (docs/developers.md, docs/designers.md)
    figma = ('[Open Tessera on Figma Community](%s).' % FIGMA_URL) if FIGMA_URL else \
        'The library is being published to Figma Community; the link will be here.'
    for key, desc in [('developers', 'Install Tessera, mount components, add types and theme it.'),
                      ('designers', 'Get the Tessera Figma library, pick a theme, choose components and hand off.')]:
        src = open(os.path.join(DOCS, key + '.md')).read().replace('FIGMA_LINK', figma)
        title = re.match(r'#\s+(.*)', src).group(1)
        body = re.sub(r'^#\s+.*\n', '', src, count=1)
        toc = ''.join('<a href="#%s">%s</a>' % (slug(t), esc(re.sub(r'^\d+[a-z]?\.\s*', '', t)))
                      for t in re.findall(r'^##\s+(.*)$', body, re.M))
        html_ = '<h1 class="title-1">%s</h1><nav class="toc" aria-label="On this page">%s</nav><div class="doc">%s</div>' % (esc(title), toc, md(body))
        write(key + '.html', page('%s · Tessera' % title, html_, '', key, nav, desc))

    # Changelog (docs/changelog.md)
    write('changelog.html', page('Changelog · Tessera', changelog_page(open(os.path.join(DOCS, 'changelog.md')).read()), '', 'changelog', nav,
                                 'A weekly summary of what changed in Tessera.'))

    # Foundations
    fparts = ['<h1 class="title-1">Foundations</h1>']
    toc = []
    for title in ['Content fundamentals', 'Visual foundations', 'Iconography', 'Rules for agents building with Tessera']:
        if title in sec:
            fparts.append('<div class="doc">%s</div>' % md(sec[title]))
            toc.append('<a href="#%s">%s</a>' % (slug(title), esc(title)))
    fparts.insert(1, '<nav class="toc" aria-label="On this page">%s</nav>' % ''.join(toc))
    write('foundations.html', page('Foundations · Tessera', '\n'.join(fparts), '', 'foundations', nav, 'Content, colour, type, space, states and icons.'))

    # Tokens
    write('tokens.html', page('Tokens · Tessera', tokens_page(tokens), '', 'tokens', nav, 'Every Tessera token.'))

    # Components index
    ci = ['<h1 class="title-1">Components</h1>',
          '<p class="lede">%d components, mounted from <code>window.Tessera</code>. Each page has a live preview, when to use it, what to use instead, and do and don\'t.</p>' % n_comp]
    for g, items in nav:
        ci.append('<h2 id="%s">%s</h2><div class="cards">' % (slug(g), esc(g)))
        for n in items:
            ci.append('<a class="card" href="%s.html"><span class="title-4">%s</span><span class="muted">%s</span></a>' % (n, n, esc(comps[n]['summary'])))
        ci.append('</div>')
    for title in ['Picking a component']:
        if title in sec:
            ci.append('<div class="doc">%s</div>' % md(sec[title]))
    if 'Components' in sec:
        m = re.search(r'Choosing between look-alikes:\n(.*)', sec['Components'], re.S)
        if m:
            ci.append('<h2 id="look-alikes">Choosing between look-alikes</h2><div class="doc">%s</div>' % md(m.group(1)))
    write('components/index.html', page('Components · Tessera', '\n'.join(ci), '../', 'components', nav, 'Every Tessera component.'))

    examples = load_examples()
    hdr = json.loads(re.match(r'/\* @ds-bundle: (\{.*?\}) \*/', open(os.path.join(DIST, 'bundle.js')).read()).group(1))
    names = [x['name'] for x in hdr['components']]
    for k, n in enumerate(flat):
        c = comps[n]
        nb = (flat[k - 1] if k else None, flat[k + 1] if k + 1 < len(flat) else None)
        exs = examples.get(n)
        write('components/%s.html' % n, page('%s · Tessera' % n, component_page(c, props, nb, exs), '../', n, nav, c['summary']))
        write('previews/%s.html' % n, preview_doc(c))
        for ex in exs or []:
            os.makedirs(os.path.join(SITE, 'previews', n), exist_ok=True)
            write('previews/%s/%s.html' % (n, ex['id']), example_doc(c, ex, names))
    print('Built %d component pages into %s' % (len(flat), SITE))


if __name__ == '__main__':
    main()
