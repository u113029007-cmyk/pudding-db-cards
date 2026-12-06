"""第 ③ 階段：內容片段 + 排版 + 風格層 + 插圖 → 截圖成 PNG。

用法：python scripts/build_png.py <編號-主題> <尺寸...>
例：  python scripts/build_png.py 001-主鍵與外鍵 a4 16x9 9x16
需要：html/_src/<編號-主題>.body.html 與 .illus.js、style/ 內的 css 與 js、
     playwright、本機字型（@fontsource/huninn、@fontsource/iansui）。
"""
import sys, pathlib
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
import os
def find_font_dir():
    """依序找字型：環境變數 CARD_FONT_DIR → 專案根目錄 node_modules → 上一層 node_modules。
    找不到時請在專案根目錄執行：npm i @fontsource/huninn @fontsource/iansui"""
    cands = [os.environ.get('CARD_FONT_DIR', ''), ROOT / 'node_modules' / '@fontsource', ROOT.parent / 'node_modules' / '@fontsource']
    for c in cands:
        if c and (pathlib.Path(c) / 'huninn' / 'index.css').exists():
            return pathlib.Path(c)
    sys.exit('找不到字型，請在專案根目錄執行：npm i @fontsource/huninn @fontsource/iansui')
FONT_DIR = find_font_dir()
SIZES = {'a4': (794, 1123, 2), '16x9': (1920, 1080, 1), '9x16': (1080, 1920, 1)}

def page_html(name, size):
    st = ROOT / 'style'
    src = ROOT / 'html' / '_src'
    fonts = ''.join(f'<link rel="stylesheet" href="{(FONT_DIR / f / "index.css").as_uri()}">' for f in ['huninn', 'iansui'])
    return f'''<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="utf-8">{fonts}
<style>{(st/'layout.css').read_text(encoding='utf-8')}</style>
<style>{(st/'theme.css').read_text(encoding='utf-8')}</style>
<script>{(st/'cat.js').read_text(encoding='utf-8')}</script>
<script>{(st/'illus.js').read_text(encoding='utf-8')}</script>
<script>{(src/(name+'.illus.js')).read_text(encoding='utf-8')}</script>
</head><body class="size-{size}">
{(src/(name+'.body.html')).read_text(encoding='utf-8')}
<script>
document.documentElement.style.setProperty('--topic', TOPIC.color);
document.documentElement.style.setProperty('--topic-soft', TOPIC.soft);
(PLACEMENT['{size}'] || []).forEach(([sel, fn, css]) => {{
  const host = document.querySelector(sel);
  const d = document.createElement('div'); d.className = 'illus'; d.style.cssText = css; d.innerHTML = fn();
  host.appendChild(d);
}});
</script></body></html>'''

def main():
    name, sizes = sys.argv[1], sys.argv[2:] or list(SIZES)
    out = ROOT / 'png'; out.mkdir(exist_ok=True)
    tmp = ROOT / 'png' / '_tmp'; tmp.mkdir(exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch()
        for s in sizes:
            w, h, scale = SIZES[s]
            f = tmp / f'{name}-{s}.html'; f.write_text(page_html(name, s), encoding='utf-8')
            pg = b.new_page(viewport={'width': w + 200, 'height': h + 200}, device_scale_factor=scale)
            pg.goto(f.as_uri()); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(700)
            pg.locator('.card').screenshot(path=str(out / f'{name}-{s}.png'))
            print('寫入', out / f'{name}-{s}.png')
        b.close()

if __name__ == '__main__':
    main()
