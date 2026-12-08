import re
import os

for page in ['cabanas-calima.html', 'hoteles-calima.html', 'fincas-calima.html']:
    p = os.path.join(r'C:\Users\danie\OneDrive\Documentos\Trabajos de Programacion\PaginaMystic\LandingMystic', page)
    if os.path.exists(p):
        with open(p, encoding='utf-8', errors='ignore') as f:
            text = f.read()
            imgs = re.findall(r'src=["\']([^"\']+\.(?:webp|jpg|jpeg|png))["\']', text)
            print(f'=== {page} ===')
            for img in set(imgs):
                print(' ', img)
