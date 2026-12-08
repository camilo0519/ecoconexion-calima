import paramiko
import os
import sys

HOST = "157.173.214.42"
PORT = 65002
USER = "u120344761"
PASS = "Paradise1107!"
REMOTE_BASE = "domains/floralwhite-heron-144857.hostingersite.com/public_html"
LOCAL_BASE = r"c:\Users\danie\Downloads\eco calima"

def ensure_remote_dir(sftp, remote_dir):
    dirs = []
    current = remote_dir
    while current and current != REMOTE_BASE:
        dirs.append(current)
        current = os.path.dirname(current).replace('\\', '/')
    dirs.reverse()
    for d in dirs:
        try:
            sftp.stat(d)
        except FileNotFoundError:
            try:
                sftp.mkdir(d)
                print(f"[DIR CREATED] {d}")
            except Exception as e:
                print(f"[DIR NOTE] {d}: {e}")

def main():
    print(f"Connecting to {HOST}:{PORT}...")
    transport = paramiko.Transport((HOST, PORT))
    transport.connect(username=USER, password=PASS)
    sftp = paramiko.SFTPClient.from_transport(transport)
    print("SFTP connected successfully.")

    # Core files to upload
    files_to_upload = [
        "index.html",
        "booking.html",
        os.path.join("assets", "css", "styles.css"),
        os.path.join("assets", "css", "journey-stories.css"),
        os.path.join("assets", "js", "booking-data.js"),
        os.path.join("assets", "js", "script.js")
    ]

    # Optional checkout files if present
    for opt in ["checkout.html", os.path.join("assets", "css", "checkout.css"), os.path.join("assets", "js", "checkout.js")]:
        if os.path.exists(os.path.join(LOCAL_BASE, opt)):
            files_to_upload.append(opt)

    # Add all files from assets/partners
    partners_dir = os.path.join(LOCAL_BASE, "assets", "partners")
    if os.path.exists(partners_dir):
        for root, _, files in os.walk(partners_dir):
            for file in files:
                rel_path = os.path.relpath(os.path.join(root, file), LOCAL_BASE)
                files_to_upload.append(rel_path)

    # Add all files from assets/logos
    logos_dir = os.path.join(LOCAL_BASE, "assets", "logos")
    if os.path.exists(logos_dir):
        for root, _, files in os.walk(logos_dir):
            for file in files:
                rel_path = os.path.relpath(os.path.join(root, file), LOCAL_BASE)
                files_to_upload.append(rel_path)

    print(f"Total files queued for upload: {len(files_to_upload)}")

    uploaded_count = 0
    for rel_path in files_to_upload:
        # ABSOLUTE SAFETY GUARD: Never touch config.php or .env
        clean_rel = rel_path.replace('\\', '/')
        if "backend/config.php" in clean_rel or clean_rel.endswith("config.php") or ".env" in clean_rel:
            print(f"[SKIP PROTECTED] {clean_rel}")
            continue

        local_full = os.path.join(LOCAL_BASE, rel_path)
        remote_full = f"{REMOTE_BASE}/{clean_rel}"
        remote_dir = os.path.dirname(remote_full).replace('\\', '/')

        ensure_remote_dir(sftp, remote_dir)

        file_size = os.path.getsize(local_full)
        print(f"Uploading: {clean_rel} ({file_size / 1024:.1f} KB)...", end=" ")
        try:
            sftp.put(local_full, remote_full)
            print("OK")
            uploaded_count += 1
        except Exception as e:
            print(f"FAILED: {e}")

    sftp.close()
    transport.close()
    print(f"\n==========================================")
    print(f"SUCCESS: {uploaded_count} files successfully uploaded to Hostinger!")
    print(f"Remote URL: https://floralwhite-heron-144857.hostingersite.com/")
    print(f"==========================================")

if __name__ == "__main__":
    main()
