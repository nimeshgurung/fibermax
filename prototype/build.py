import base64, json, pathlib, re, subprocess, sys, tempfile

PROJECT = pathlib.Path(__file__).parent
APP = PROJECT / "src" / "app.html"
FEATURES = PROJECT / "src" / "features"
MASCOT = PROJECT / "assets" / "mascot"
MEALS = PROJECT / "assets" / "meals"
CACHE = PROJECT / ".cache"
BUILT_PAGE = PROJECT / "dist" / "index.html"
FEATURE_SLOT = re.compile(r"\{\{feature:(\w+)\}\}")

MASCOT_POSES = ["idle", "open", "joy", "tired"]
PHOTO_SIZE = 1024
MEAL_PLATES = [
    ("lentils-rice-spinach", (.498, .498, .421)),
    ("beans-avocado-sweetcorn", (.5, .5, .433)),
]


def inline_webp(image, cache_name, ffmpeg_filter, quality):
    cached = CACHE / f"{cache_name}.webp"
    if not cached.exists() or cached.stat().st_mtime < image.stat().st_mtime:
        with tempfile.TemporaryDirectory() as tmp:
            resized = pathlib.Path(tmp) / "resized.png"
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(image), "-vf", ffmpeg_filter, str(resized)], check=True)
            subprocess.run(["cwebp", "-quiet", "-q", str(quality), "-alpha_q", "92", str(resized), "-o", str(cached)], check=True)
    return "data:image/webp;base64," + base64.b64encode(cached.read_bytes()).decode()


def sticker_crop(centre_x, centre_y, radius):
    side = 2 * radius * PHOTO_SIZE
    left = (centre_x - radius) * PHOTO_SIZE
    top = (centre_y - radius) * PHOTO_SIZE
    return f"crop={side:.0f}:{side:.0f}:{left:.0f}:{top:.0f},scale=320:320:flags=lanczos"


def inline_assets(page):
    poses = {pose: inline_webp(MASCOT / f"{pose}.png", f"mascot-{pose}", "scale=464:464:flags=lanczos", 86) for pose in MASCOT_POSES}
    meals = [inline_webp(MEALS / f"{meal}.png", f"meal-{meal}", "scale=640:640:flags=lanczos", 78) for meal, _ in MEAL_PLATES]
    stickers = [inline_webp(MEALS / f"{meal}.png", f"sticker-{meal}", sticker_crop(*plate), 80) for meal, plate in MEAL_PLATES]
    return (page.replace("__MASCOT_POSES__", json.dumps(poses))
                .replace("__MEAL_PHOTOS__", json.dumps(meals))
                .replace("__MEAL_STICKERS__", json.dumps(stickers)))


def inline_features(page, only):
    styles, scripts = [], []
    for name in FEATURE_SLOT.findall(page):
        file = FEATURES / f"{name}.html"
        included = file.exists() and (only is None or name in only)
        feature = file.read_text() if included else ""
        styles += re.findall(r"<style>(.*?)</style>", feature, re.S)
        scripts += [f"<script>{code}</script>" for code in re.findall(r"<script>(.*?)</script>", feature, re.S)]
        markup = re.sub(r"<style>.*?</style>|<script>.*?</script>", "", feature, flags=re.S).strip()
        page = page.replace(f"{{{{feature:{name}}}}}", markup)
    head_end = page.index("</style>")
    page = page[:head_end] + "\n".join(styles) + "\n" + page[head_end:]
    body_end = page.rindex("</body>")
    return page[:body_end] + "\n".join(scripts) + "\n" + page[body_end:]


def build(only=None):
    CACHE.mkdir(exist_ok=True)
    page = inline_features(inline_assets(APP.read_text()), only)
    if "__MASCOT_POSES__" in page or FEATURE_SLOT.search(page):
        raise SystemExit("a placeholder was left unfilled")
    return page


if __name__ == "__main__":
    args = sys.argv[1:]
    only = None
    if args[:1] == ["--only"]:
        only, args = set(args[1].split(",")), args[2:]
    page = build(only)
    for out in [pathlib.Path(a) for a in args] or [BUILT_PAGE]:
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(page)
        print(out, len(page) // 1024, "KB")
