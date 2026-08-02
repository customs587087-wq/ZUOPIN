from pathlib import Path

from PIL import Image, ImageOps


root = Path(r"E:\xst\ZUOPIN\portfolio\public\works")
before = 0
after = 0
count = 0

for path in root.rglob("*"):
    if not path.is_file() or path.suffix.lower() not in {".png", ".jpg", ".jpeg"}:
        continue

    original_size = path.stat().st_size
    temp_path = path.with_name(path.stem + ".web-ready" + path.suffix)

    with Image.open(path) as source:
        image = ImageOps.exif_transpose(source)
        image.thumbnail((1600, 1600), Image.Resampling.LANCZOS)

        if path.suffix.lower() == ".png":
            image.save(temp_path, format="PNG", optimize=True, compress_level=9)
        else:
            if image.mode not in {"RGB", "L"}:
                image = image.convert("RGB")
            image.save(temp_path, format="JPEG", quality=82, optimize=True, progressive=True)

    temp_path.replace(path)
    before += original_size
    after += path.stat().st_size
    count += 1

print(f"optimized={count} before_mb={before / 1024 / 1024:.2f} after_mb={after / 1024 / 1024:.2f}")
