"""检查 Pages 构建产物中的站内页面、下载链接和锚点。"""
import json
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import quote, unquote, urljoin, urlsplit


class Page(HTMLParser):
    def __init__(self, content):
        super().__init__()
        self.links = set()
        self.anchors = set()
        self.feed(content)
        self.close()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get("id"):
            self.anchors.add(attrs["id"])
        if tag == "a" and attrs.get("name"):
            self.anchors.add(attrs["name"])
        if tag in ("a", "area") and attrs.get("href"):
            self.links.add(attrs["href"])


def check_links(dist, homepage):
    site = urlsplit(homepage)
    base = site.path.rstrip("/") + "/"
    files = {p.relative_to(dist).as_posix() for p in dist.rglob("*") if p.is_file()}
    if "index.html" not in files:
        sys.exit(f"找不到 {dist}/index.html，请先运行 npm run build")
    pages = {f: Page((dist / f).read_text(encoding="utf-8")) for f in files if f.endswith(".html")}
    errors = []
    for source, page in sorted(pages.items()):
        page_url = urljoin(homepage, quote(source))
        for href in sorted(page.links):
            url = urlsplit(urljoin(page_url, href))
            if url.scheme not in ("https", "http") or url.netloc != site.netloc:
                continue
            path = unquote(url.path)
            target = path[len(base):] if path.startswith(base) else None
            if target is not None and target not in files:
                target = (Path(target) / "index.html").as_posix()
            if target not in files:
                errors.append((source, href, "目标文件不存在"))
                continue
            fragment = unquote(url.fragment).split(":~:text=", 1)[0]
            if fragment and fragment.lower() != "top" and target in pages and fragment not in pages[target].anchors:
                errors.append((source, href, "目标锚点不存在"))
    for source, href, reason in errors:
        print(f"{source} → {href}（{reason}）", file=sys.stderr)
    print(f"已检查 {len(pages)} 个 HTML 页面，发现 {len(errors)} 处站内断链。")
    return bool(errors)


if __name__ == "__main__":
    root = Path(__file__).resolve().parents[1]
    dist = Path(sys.argv[1]) if len(sys.argv) > 1 else root / "docs/.vitepress/dist"
    homepage = json.loads((root / "package.json").read_text())["homepage"]
    sys.exit(check_links(dist, homepage))
