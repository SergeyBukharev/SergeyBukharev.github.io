"""Build the 64 px tab portraits with Pillow. Run python tools/build-avatar-favicons.py."""

from pathlib import Path

from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
MEDIA = ROOT / "new" / "media"
SOURCE = MEDIA / "avatars"
OUTPUT = MEDIA / "avatar-favicons"
ICON_SIZE = (64, 64)

# Left, top and side in source pixels. These portraits have props, hats or
# silhouettes that shift the center of the upper foreground away from the face.
CROPS = {
    5: (67, -6, 161),
    20: (68, 1, 159),
    26: (76, 6, 139),
    32: (105, 6, 145),
    33: (97, 0, 143),
    34: (93, 0, 143),
    35: (108, -3, 139),
    40: (84, 0, 134),
    45: (64, -7, 154),
    100: (87, 8, 136),
    112: (105, 64, 126),
    114: (76, 133, 126),
    119: (75, -1, 145),
    132: (87, 10, 140),
    133: (87, 10, 140),
}


def portrait_crop(image):
    silhouette = image.getchannel("A").point(lambda alpha: 255 if alpha >= 70 else 0)
    _, top, _, bottom = silhouette.getbbox()
    height = bottom - top
    left, _, right, _ = silhouette.crop(
        (0, top, image.width, top + round(height * 0.18))
    ).getbbox()
    side = round(height * 0.267)
    return round((left + right - side) / 2), top - round(side * 0.04), side


def main():
    OUTPUT.mkdir(exist_ok=True)
    for source in SOURCE.glob("*.webp"):
        if not source.stem.isdecimal():
            continue
        number = int(source.stem)
        with Image.open(source) as original:
            image = original.convert("RGBA")

        if number == 1:
            # Preserve the framing of the site's existing static favicon.
            left, top, side = 83, 0, 130
            target = MEDIA / "favicon-avatar.png"
        else:
            left, top, side = CROPS.get(number) or portrait_crop(image)
            target = OUTPUT / (source.stem + ".png")

        image.crop((left, top, left + side, top + side)).resize(
            ICON_SIZE, Image.Resampling.LANCZOS
        ).save(target, optimize=True)


if __name__ == "__main__":
    main()
