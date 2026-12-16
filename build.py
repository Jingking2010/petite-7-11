#!/usr/bin/env python3
"""Rebuild the site from src/. Writes:
  index.html        public website (GitHub Pages): not indexed, with privacy footer
  dist/artifact.html  same page for the Claude artifact (no footer, no noindex)
Then checks the script for syntax errors with node if available."""
import pathlib, subprocess, shutil, re
R = pathlib.Path(__file__).parent
ORDER = ["head.html", "body.html", "deals_block.js", "brands.js", "more_brands.js", "art.js", "app.js", "app2.js"]
page = "".join((R / "src" / f).read_text(encoding="utf-8") for f in ORDER)
(R / "dist").mkdir(exist_ok=True)
(R / "dist" / "artifact.html").write_text(page, encoding="utf-8")
site = page.replace("<head>", '<head>\n<meta name="robots" content="noindex, nofollow">', 1)
site = site.replace("</body>", '<footer style="padding:28px 20px 40px;text-align:center;font-size:12px;color:#7d7268"><a href="privacy.html" style="color:inherit">Privacy and disclosure</a></footer>\n</body>', 1)
(R / "index.html").write_text(site, encoding="utf-8")
m = re.search(r"<script>(.*)</script>", page, re.S)
if m and shutil.which("node"):
    p = R / "dist" / "check.js"; p.write_text(m.group(1), encoding="utf-8")
    subprocess.run(["node", "--check", str(p)], check=True); p.unlink()
print("built index.html and dist/artifact.html")
