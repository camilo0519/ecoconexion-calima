import paramiko
import os

HOST = '157.173.214.42'
PORT = 65002
USER = 'u120344761'
PASS = 'Paradise1107!'
REMOTE_BASE = 'domains/floralwhite-heron-144857.hostingersite.com/public_html'
LOCAL_BASE = r'c:\Users\danie\Downloads\eco calima'

transport = paramiko.Transport((HOST, PORT))
transport.connect(username=USER, password=PASS)
sftp = paramiko.SFTPClient.from_transport(transport)

files = [
    'index.html',
    'pasadias.html',
    'aventura.html',
    'alojamientos.html',
    'paquetes.html',
    os.path.join('assets', 'js', 'booking-data.js'),
    os.path.join('assets', 'js', 'script.js')
]

for f in files:
    local_path = os.path.join(LOCAL_BASE, f)
    remote_path = f"{REMOTE_BASE}/{f.replace(os.sep, '/')}"
    print(f"Uploading {f}...", end=' ')
    sftp.put(local_path, remote_path)
    print("OK")

sftp.close()
transport.close()
print("All corrected files successfully synced to Hostinger!")
