from pathlib import Path

from PIL import Image, ImageOps, ImageSequence


project = Path(r"E:\xst\ZUOPIN\portfolio")
works = project / "public" / "works"


def resize(image, limit):
    image = ImageOps.exif_transpose(image)
    image.thumbnail((limit, limit), Image.Resampling.LANCZOS)
    return image


converted = 0
for source_path in list(works.rglob("*")):
    if not source_path.is_file() or source_path.suffix.lower() not in {".png", ".jpg", ".jpeg"}:
        continue

    target_path = source_path.with_suffix(".webp")
    with Image.open(source_path) as source:
        image = resize(source, 1400)
        image.save(target_path, "WEBP", quality=76, method=6)
    source_path.unlink()
    converted += 1


optimized_animated = 0
for source_path in works.rglob("*.webp"):
    if source_path.stem.endswith(".web-ready"):
        continue

    with Image.open(source_path) as source:
        if not getattr(source, "is_animated", False):
            continue

        frames = []
        durations = []
        for frame in ImageSequence.Iterator(source):
            durations.append(frame.info.get("duration", source.info.get("duration", 80)))
            frames.append(resize(frame.convert("RGBA"), 720))

        temp_path = source_path.with_name(source_path.stem + ".web-ready.webp")
        frames[0].save(
            temp_path,
            "WEBP",
            save_all=True,
            append_images=frames[1:],
            duration=durations,
            loop=source.info.get("loop", 0),
            quality=62,
            method=4,
        )
    temp_path.replace(source_path)
    optimized_animated += 1


for text_path in [*project.joinpath("src").rglob("*.jsx"), *project.joinpath("src").rglob("*.css"), *project.joinpath("src").rglob("*.json")]:
    content = text_path.read_text(encoding="utf-8")
    updated = content.replace(".png", ".webp").replace(".jpg", ".webp").replace(".jpeg", ".webp")
    if updated != content:
        text_path.write_text(updated, encoding="utf-8")


total = sum(path.stat().st_size for path in works.rglob("*") if path.is_file())
print(f"converted={converted} animated_optimized={optimized_animated} total_mb={total / 1024 / 1024:.2f}")
