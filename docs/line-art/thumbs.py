"""python3 docs/line-art/thumbs.py [folder of salvage-rights-line-art]
Makes the small picture of every new or changed drawing in that repository's full/, in its thumb/ and in the app, which keeps only the small ones.
Small means 400 pixels, four greys, lossless WebP: about 8 KB. At 320 pixels, or with three greys, the fine lines break up."""
import io, json, os, sys
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../.."))
ART = os.path.join(ROOT, "packages/family-battletech/src/artwork")
REPOSITORY = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "../salvage-rights-line-art")


def thumb(path):
    small = Image.open(path).convert("L").resize((400, 400), Image.LANCZOS).point(lambda v: round(v / 85) * 85)
    out = io.BytesIO()
    small.save(out, "WEBP", lossless=True, quality=100, method=5)
    return out.getvalue()


def write(path, data):
    if os.path.exists(path) and open(path, "rb").read() == data:
        return 0
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, "wb").write(data)
    return 1


def main():
    looks = set(line.split('"id": "')[1].split('"')[0] for line in open(os.path.join(ART, "looks-list.ts"), encoding="utf8") if line.startswith('  {"id": "'))
    # Withdrawn drawings stay in the repository, but no longer go into the app.
    withdrawn = set(json.load(open(os.path.join(ROOT, "docs/line-art/withdrawn.json"), encoding="utf8"))) - looks
    made = 0
    names = sorted(name[:-4] for name in os.listdir(os.path.join(REPOSITORY, "full")) if name.endswith(".png"))
    for name in names:
        full, small = os.path.join(REPOSITORY, "full", f"{name}.png"), os.path.join(REPOSITORY, "thumb", f"{name}.webp")
        if not os.path.exists(small) or os.path.getmtime(full) > os.path.getmtime(small):
            write(small, thumb(full))
        if name in withdrawn:
            continue
        made += write(os.path.join(ART, "looks" if name in looks else "", f"{name}.webp"), open(small, "rb").read())
    print(len(names), "drawings,", made, "new or changed in the app")


main()
