#!/usr/bin/env python3
from pathlib import Path
from html.parser import HTMLParser
import sys
ROOT=Path(__file__).resolve().parents[1]
PAGES=["index.html","funktionen.html","download.html","datenschutz.html","support.html","impressum.html"]
class Links(HTMLParser):
 def __init__(self):super().__init__();self.links=[]
 def handle_starttag(self,tag,attrs):
  d=dict(attrs)
  for key in ["href","src"]:
   if d.get(key):self.links.append(d[key])
def main():
 problems=[]
 for name in PAGES:
  f=ROOT/"site"/name
  if not f.exists():problems.append("missing "+name);continue
  t=f.read_text()
  if "lovable.app" in t:problems.append("Lovable reference in "+name)
  l=Links();l.feed(t)
  for item in l.links:
   if item.startswith(("/","https:","http:","mailto:","tel:","#")):
    if item.startswith("/") and not (ROOT/"site"/(item.lstrip("/") or "index.html")).is_file():problems.append("broken link "+item)
   elif not (ROOT/"site"/item).is_file():problems.append("broken reference "+item)
 if "--release" in sys.argv:
  for name in ("datenschutz.html","impressum.html","support.html"):
   text=(ROOT/"site"/name).read_text()
   if "Entwurf" in text or "[" in text:problems.append("legal draft "+name)
  flags=(ROOT/"docs"/"APPROVALS.md").read_text()
  if "LEGAL_APPROVED: YES" not in flags or "PRIVACY_TECHNICAL_AUDIT: YES" not in flags:problems.append("approvals missing")
 for problem in problems:print("ERROR:",problem,file=sys.stderr)
 print("Checked",len(PAGES),"pages; errors:",len(problems))
 return 1 if problems else 0
if __name__=="__main__":raise SystemExit(main())
