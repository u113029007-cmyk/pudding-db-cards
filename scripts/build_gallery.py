"""產生作品集網頁：掃描 png/，製作縮圖到 png/thumbs/，輸出專案根目錄的 index.html。

用法：python scripts/build_gallery.py
- 主題名稱與副標：讀 notes/NNN-主題.md 的 title、subtitle
- 主題主色：讀 html/_src/NNN-主題.illus.js 的 TOPIC.color
- 個別圖片的註記：寫在 scripts/gallery_notes.json（檔名 → 註記文字）
新增主題後重新執行一次即可。
"""
import json, re, html, pathlib
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
PNG = ROOT / 'png'
THUMB = PNG / 'thumbs'
ORDER = [('-a4', '學習圖卡', 'A4'), ('-16x9', '學習圖卡', '16:9'), ('-9x16', '學習圖卡', '9:16'),
         ('-封面-16x9', '主題封面', '16:9'), ('-海報-9x16', '手機海報', '9:16')]

def read_meta(key):
    meta = {'title': key.split('-', 1)[-1], 'subtitle': '', 'color': '#C95C44'}
    note = ROOT / 'notes' / f'{key}.md'
    if note.exists():
        t = note.read_text(encoding='utf-8')
        for k in ('title', 'subtitle'):
            m = re.search(rf'^{k}:\s*(.+)$', t, re.M)
            if m: meta[k] = m.group(1).strip()
    js = ROOT / 'html' / '_src' / f'{key}.illus.js'
    if js.exists():
        m = re.search(r"color:\s*'(#[0-9A-Fa-f]{6})'", js.read_text(encoding='utf-8'))
        if m: meta['color'] = m.group(1)
    return meta

def thumb(src):
    THUMB.mkdir(exist_ok=True)
    dst = THUMB / (src.stem + '.jpg')
    if not dst.exists() or dst.stat().st_mtime < src.stat().st_mtime:
        im = Image.open(src).convert('RGB')
        im.thumbnail((640, 640))
        im.save(dst, 'JPEG', quality=82)
    return dst

def main():
    notes_file = ROOT / 'scripts' / 'gallery_notes.json'
    notes = json.loads(notes_file.read_text(encoding='utf-8')) if notes_file.exists() else {}
    files = sorted(p for p in PNG.glob('*.png'))
    groups = {}
    for f in files:
        key = None
        for suf, _, _ in sorted(ORDER, key=lambda o: -len(o[0])):
            if f.stem.endswith(suf):
                key = f.stem[: -len(suf)]; break
        if key is None:
            key = f.stem
        groups.setdefault(key, []).append(f)

    sections = []
    for key in sorted(groups):
        meta = read_meta(key)
        def rank(f):
            for i, (suf, _, _) in enumerate(ORDER):
                if f.stem == key + suf: return i
            return 99
        items = []
        for f in sorted(groups[key], key=rank):
            t = thumb(f)
            label = next(((u, s) for suf, u, s in ORDER if f.stem == key + suf), ('作品', ''))
            if '系列' in key: label = ('系列封面', label[1])
            note = notes.get(f.stem, '')
            items.append(f'''
      <figure class="item">
        <a href="png/{html.escape(f.name)}" data-full="png/{html.escape(f.name)}"><img src="png/thumbs/{html.escape(t.name)}" alt="{html.escape(f.stem)}" loading="lazy"></a>
        <figcaption><b>{label[0]}</b><span>{label[1]}</span></figcaption>
        {f'<p class="note">{html.escape(note)}</p>' if note else ''}
      </figure>''')
        num = key.split('-', 1)[0]
        sections.append(f'''
  <section class="topic" style="--c:{meta['color']}">
    <header><span class="num">{num}</span><h2>{html.escape(meta['title'])}</h2></header>
    {f'<p class="sub">{html.escape(meta["subtitle"])}</p>' if meta['subtitle'] else ''}
    <div class="grid">{''.join(items)}
    </div>
  </section>''')

    page = f'''<!DOCTYPE html>
<html lang="zh-Hant"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>布丁的資料庫原理圖卡｜作品集</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Huninn&family=Iansui&display=swap">
<style>
  :root {{ --paper:#EFE4CF; --ink:#1F2A44; --muted:#4A4232; --sheet:#FFFDF8; --shadow:rgba(140,110,60,.22); }}
  * {{ box-sizing:border-box; }}
  body {{ margin:0; background:var(--paper); color:var(--ink); font-family:'Iansui','Noto Sans TC',sans-serif;
    background-image: radial-gradient(circle at 13% 27%, rgba(90,70,40,.3) 0 1.2px, transparent 1.6px),
      radial-gradient(circle at 71% 63%, rgba(90,70,40,.25) 0 1px, transparent 1.4px);
    background-size:173px 151px, 211px 197px; }}
  main {{ max-width:1180px; margin:0 auto; padding:56px 28px 80px; }}
  .kicker {{ font-family:'Huninn'; color:var(--muted); letter-spacing:.08em; }}
  h1 {{ font-family:'Huninn'; font-size:44px; margin:.15em 0 .1em; }}
  h1::after {{ content:""; display:block; width:84px; height:6px; border-radius:9px; background:#C95C44; margin-top:10px; }}
  .lead {{ color:var(--muted); margin:14px 0 40px; }}
  .topic {{ background:var(--sheet); border-radius:18px; padding:26px 28px 28px; margin:0 0 34px; box-shadow:6px 6px 0 var(--shadow); position:relative; }}
  .topic::before {{ content:""; position:absolute; top:-10px; left:34px; width:92px; height:20px; background:var(--c); opacity:.35; transform:rotate(-4deg); }}
  .topic header {{ display:flex; align-items:center; gap:12px; }}
  .num {{ font-family:'Huninn'; background:var(--c); color:#fff; border-radius:999px; padding:2px 14px; }}
  .topic h2 {{ font-family:'Huninn'; font-weight:400; font-size:28px; margin:0; }}
  .sub {{ color:var(--muted); margin:8px 0 18px; }}
  .grid {{ display:grid; grid-template-columns:repeat(auto-fill, minmax(190px, 1fr)); gap:18px; align-items:start; }}
  .item {{ margin:0; }}
  .item img {{ width:100%; display:block; border-radius:8px; box-shadow:3px 3px 0 var(--shadow); transition:transform .15s; }}
  .item a:hover img {{ transform:translateY(-3px); }}
  figcaption {{ display:flex; gap:8px; align-items:baseline; margin-top:8px; font-size:15px; }}
  figcaption b {{ font-family:'Huninn'; font-weight:400; }}
  figcaption span {{ color:var(--muted); font-size:13px; }}
  .note {{ font-size:13px; line-height:1.55; color:#7A3E2E; background:#F6E3DA; border-radius:8px; padding:8px 10px; margin:8px 0 0; }}
  footer {{ color:var(--muted); font-size:13px; text-align:center; margin-top:40px; }}
  #box {{ position:fixed; inset:0; background:rgba(31,42,68,.82); display:none; align-items:center; justify-content:center; padding:24px; cursor:zoom-out; z-index:9; }}
  #box img {{ max-width:100%; max-height:100%; border-radius:6px; }}
</style></head>
<body><main>
  <div class="kicker">資料庫原理．教學圖卡系列</div>
  <h1>布丁的資料庫原理圖卡｜作品集</h1>
  <p class="lead">同一個 Agent 依固定風格產生的全部作品。每個主題 5 張：學習圖卡 A4、16:9、9:16，主題封面，手機海報。點圖可放大。</p>
  {''.join(sections)}
  <footer>圖卡由 Claude 依專案風格規則以 HTML／SVG 繪製後截圖產生。</footer>
</main>
<div id="box"><img alt=""></div>
<script>
  const box = document.getElementById('box'), big = box.querySelector('img');
  document.querySelectorAll('a[data-full]').forEach(a => a.addEventListener('click', e => {{
    e.preventDefault(); big.src = a.dataset.full; box.style.display = 'flex'; }}));
  box.addEventListener('click', () => {{ box.style.display = 'none'; big.src = ''; }});
  document.addEventListener('keydown', e => {{ if (e.key === 'Escape') box.click(); }});
</script>
</body></html>'''
    (ROOT / 'index.html').write_text(page, encoding='utf-8')
    print('完成：index.html，共', sum(len(v) for v in groups.values()), '張')

if __name__ == '__main__':
    main()
