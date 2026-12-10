import pathlib, re, subprocess, sys

HERE = pathlib.Path(__file__).parent
REPO = HERE.parent.parent
PROTOTYPE_PAGE = REPO / "prototype" / "dist" / "index.html"
SOURCE = HERE / "src"
OUT = HERE / "dist" / "index.html"
FEATURES = ["shell", "data", "sheet", "entry", "hub", "colony", "gut", "league", "steady", "creator", "boot"]
SCREEN_TOP = '<div class="status" aria-hidden="true">'
BRIEF = re.compile(r'<aside class="brief">.*?</aside>', re.S)
TITLE = re.compile(r"<title>.*?</title>", re.S)
SKIP_INTRO = "<script>history.replaceState(null, '', location.pathname + '#skip-intro');</script>\n"


def built_prototype():
    subprocess.run([sys.executable, str(REPO / "prototype" / "build.py")], check=True, stdout=subprocess.DEVNULL)
    return PROTOTYPE_PAGE.read_text()


def split(fragment):
    styles = re.findall(r"<style>(.*?)</style>", fragment, re.S)
    scripts = re.findall(r"<script>(.*?)</script>", fragment, re.S)
    markup = re.sub(r"<style>.*?</style>|<script>.*?</script>", "", fragment, flags=re.S).strip()
    return styles, scripts, markup


def insert_once(page, anchor, text, before=True):
    if page.count(anchor) != 1:
        raise SystemExit(f"expected one {anchor!r} in the prototype page")
    return page.replace(anchor, text + anchor if before else anchor + text)


def build():
    page = built_prototype()
    styles, scripts, markup = [], [], []
    for name in FEATURES:
        css = SOURCE / f"{name}.css"
        if not (SOURCE / f"{name}.html").exists():
            continue
        if css.exists():
            styles.append(css.read_text())
        s, j, m = split((SOURCE / f"{name}.html").read_text())
        styles += s
        scripts += j
        if m:
            markup.append(m)
    brief = (SOURCE / "brief.html").read_text().strip()
    page = BRIEF.sub(lambda _: brief, page, count=1)
    page = TITLE.sub("<title>FiberMax challenges</title>", page, count=1)
    page = insert_once(page, "</head>", "<style>\n" + "\n".join(styles) + "\n</style>\n")
    page = insert_once(page, '<div class="garden"', SKIP_INTRO)
    page = insert_once(page, SCREEN_TOP, "\n".join(markup) + "\n")
    body_end = page.rindex("</body>")
    page = page[:body_end] + "\n".join(f"<script>{code}</script>" for code in scripts) + "\n" + page[body_end:]
    return page


if __name__ == "__main__":
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(build())
    print(OUT, OUT.stat().st_size // 1024, "KB")
