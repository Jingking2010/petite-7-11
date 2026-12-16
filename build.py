#!/usr/bin/env python3
"""Build Petite 7-11 from src/. Writes index.html (public site, not indexed) and build/artifact.html (Claude version)."""
import pathlib, subprocess, sys
R = pathlib.Path(__file__).parent
parts = ["head.html","body.html","deals_block.js","brands.js","more_brands.js","art.js","app.js","app2.js"]
html = "".join((R/"src"/p).read_text(encoding="utf-8") for p in parts)
(R/"build").mkdir(exist_ok=True)
(R/"build"/"artifact.html").write_text(html, encoding="utf-8")
site = html.replace("<head>", '<head>\n<meta name="robots" content="noindex, nofollow">', 1)
site = site.replace("</body>", '<footer style="padding:28px 20px 40px;text-align:center;font-size:12px;color:#7d7268"><a href="privacy.html" style="color:inherit">Privacy and disclosure</a></footer>\n</body>', 1)
(R/"index.html").write_text(site, encoding="utf-8")
js = html.split("<script>",1)[1].rsplit("</script>",1)[0]
(R/"build"/"check.js").write_text(js, encoding="utf-8")
r = subprocess.run(["node","--check",str(R/"build"/"check.js")], capture_output=True, text=True)
if r.returncode: print(r.stderr); sys.exit(1)
print("Built index.html and build/artifact.html; script syntax OK")
