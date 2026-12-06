"""第 ② 階段：把內容片段 + style/layout.css 組成三種尺寸的單檔 HTML。

用法：python scripts/build_html.py <內容片段.body.html> <輸出資料夾> [尺寸...]（預設三種都做）
輸出：<輸出資料夾>/<編號-主題>-a4.html、-16x9.html、-9x16.html
CSS 會內嵌進每個 HTML，讓單一檔案可以獨立打開分享。
字型：線上用 Google Fonts 載入粉圓（Huninn）與芫荽（Iansui）。
"""
import sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Huninn&family=Iansui&display=swap">'
SIZES = ['a4', '16x9', '9x16']

def build(body_path, out_dir, sizes=None):
    body_path = pathlib.Path(body_path)
    name = body_path.name.replace('.body.html', '')
    body = body_path.read_text(encoding='utf-8')
    css = (ROOT / 'style' / 'layout.css').read_text(encoding='utf-8')
    title = name.split('-', 1)[-1]
    out_dir = pathlib.Path(out_dir); out_dir.mkdir(parents=True, exist_ok=True)
    for s in (sizes or SIZES):
        html = f'''<!DOCTYPE html>
<html lang="zh-Hant"><head><meta charset="utf-8">
<title>{title}（{s}）</title>
{FONTS}
<style>
{css}
</style></head>
<body class="size-{s}">
{body}
</body></html>
'''
        (out_dir / f'{name}-{s}.html').write_text(html, encoding='utf-8')
        print('寫入', out_dir / f'{name}-{s}.html')

if __name__ == '__main__':
    build(sys.argv[1], sys.argv[2], sys.argv[3:] or None)
