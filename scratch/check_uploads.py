import glob, os

print("Searching uploads...")
for f in glob.glob('uploads/*.webp'):
    size = os.path.getsize(f)
    # let's print some
print(f"Total uploads: {len(glob.glob('uploads/*.webp'))}")
