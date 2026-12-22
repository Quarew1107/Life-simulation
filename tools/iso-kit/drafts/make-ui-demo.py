"""Makes ui-demo.html: the real game with the draft interface on top (run it again after index.html changes).
   python tools/iso-kit/drafts/make-ui-demo.py     then open tools/iso-kit/drafts/ui-demo.html"""
import pathlib
H = pathlib.Path(__file__).resolve().parent; s = (H.parents[2] / 'index.html').read_text(encoding='utf-8')
D = 'tools/iso-kit/drafts/'; s = s.replace('<head>', '<head>\n<base href="../../../">', 1)
s = s.replace('</head>', f'<link rel="stylesheet" href="{D}ui-storybook.css">\n</head>', 1)
main = '<script src="js/main.js"></script>'; assert s.count(main) == 1
s = s.replace(main, f'<script src="{D}p-portraits.js"></script>\n<script src="{D}ui-storybook.js"></script>\n' + main)
(H / 'ui-demo.html').write_text(s, encoding='utf-8'); print('written')
