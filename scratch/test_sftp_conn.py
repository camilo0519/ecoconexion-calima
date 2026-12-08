import paramiko

HOST = "157.173.214.42"
PORT = 65002
USER = "u120344761"
PASS = "Paradise1107!"
REMOTE_BASE = "domains/floralwhite-heron-144857.hostingersite.com/public_html"

try:
    transport = paramiko.Transport((HOST, PORT))
    transport.connect(username=USER, password=PASS)
    sftp = paramiko.SFTPClient.from_transport(transport)
    print("SFTP connected successfully.")
    
    # Check directory listing of public_html
    file_list = sftp.listdir(REMOTE_BASE)
    print("Remote public_html files count:", len(file_list))
    print("Some entries:", file_list[:10])
    
    sftp.close()
    transport.close()
    print("Connection test passed.")
except Exception as e:
    print(f"Connection failed: {e}")
