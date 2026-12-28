"""Создать sitemap.xml и дополнить robots.txt после публикации на HTTPS-домене."""
from pathlib import Path
from urllib.parse import urlsplit
from xml.sax.saxutils import escape
import sys
if len(sys.argv)!=2:
    raise SystemExit('Использование: python generate_sitemap.py https://your-real-site.ru')
base=sys.argv[1].rstrip('/')
u=urlsplit(base)
if u.scheme!='https' or not u.hostname or u.username or u.password or u.query or u.fragment or u.path not in ('','/'):
    raise SystemExit('Укажите настоящий корневой HTTPS URL, например https://your-real-site.ru')
root=Path(__file__).resolve().parent
files=[p for p in root.rglob('index.html') if not p.is_relative_to(root/'cart')]
urls=[]
for p in sorted(files):
    rel=p.relative_to(root).as_posix()
    uri=base+'/' if rel=='index.html' else base+'/'+rel[:-10]
    urls.append('<url><loc>'+escape(uri)+'</loc></url>')
xml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+'\n'.join(urls)+'\n</urlset>\n'
(root/'sitemap.xml').write_text(xml,encoding='utf-8')
(root/'robots.txt').write_text('User-agent: *\nDisallow: /cart/\nSitemap: '+base+'/sitemap.xml\n',encoding='utf-8')
print('Готово:',len(urls),'страниц. ВНИМАНИЕ: удалите noindex после подготовки настоящих цен, реквизитов, лицензий, политики и оплаты.')
