"""Run after adding or replacing a picture in media/:  python3 tools/small-pictures.py   (needs: pip install Pillow)
Makes a lighter copy of each picture in media/small/, a sharp one for big or high-resolution screens in media/large/, and rewrites pictures.js with the sizes."""
import glob, json, os
from PIL import Image

SKIP = {"hero_photo.jpg", "hero_heatmap.jpg", "samay_thakur.jpg"}
os.makedirs("media/small", exist_ok=True)
os.makedirs("media/large", exist_ok=True)
rows = []
for path in sorted(glob.glob("media/*.jpg") + glob.glob("media/*.png")):
    name = os.path.basename(path)
    if name in SKIP:
        continue
    picture = Image.open(path).convert("RGB")
    width, height = picture.size
    full = picture
    if width > 900:
        picture = picture.resize((900, round(height * 900 / width)), Image.LANCZOS)
    small = "media/small/" + os.path.splitext(name)[0] + ".webp"
    picture.save(small, "WEBP", quality=82, method=6)
    row = [width, height]
    if os.path.getsize(small) < os.path.getsize(path) * 0.9:
        row += [small, picture.width]
        if width > 900:
            large = "media/large/" + os.path.splitext(name)[0] + ".webp"
            full.save(large, "WEBP", quality=78, method=6)
            if os.path.getsize(large) < os.path.getsize(path) * 0.9:
                row.append(large)
            else:
                os.remove(large)
    else:
        os.remove(small)
    rows.append(json.dumps(path) + ": " + json.dumps(row))
with open("pictures.js", "w") as out:
    out.write("// Made by tools/small-pictures.py: picture sizes and lighter copies. A picture missing here still works.\n")
    out.write("const PICTURES={\n" + ",\n".join(rows) + "\n};\n")
print(len(rows), "pictures ready")
