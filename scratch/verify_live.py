import urllib.request
import re

BASE = 'https://floralwhite-heron-144857.hostingersite.com/'
html = urllib.request.urlopen(BASE).read().decode('utf-8')

matches = re.findall(r'src=["\'](assets/partners/[^"\']+)["\']', html)
print('Total partner images found in live HTML:', len(matches))
for m in matches:
    url = BASE + m
    try:
        r = urllib.request.urlopen(url)
        print(f" [OK] {m} -> HTTP {r.status} ({len(r.read())/1024:.1f} KB) Content-Type: {r.headers.get('Content-Type')}")
    except Exception as e:
        print(f" [ERR] {m} -> {e}")
