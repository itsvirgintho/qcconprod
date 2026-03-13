#!/usr/bin/env bash
set -euo pipefail

ROOT="https://qcconprod.com"
OUT_DIR="/Users/diegovirgen/qcconprod/public/qc-resources"
TMP_DIR="$(mktemp -d)"

SEEDS=(
  "https://qcconprod.com/main.cfm"
  "https://qcconprod.com/products/main.cfm"
  "https://qcconprod.com/products/MSDS.cfm"
  "https://qcconprod.com/products/PIBs.cfm"
  "https://qcconprod.com/products/stains_renew.cfm"
  "https://qcconprod.com/color_charts/main.cfm"
  "https://qcconprod.com/products/color_hardeners_releases.cfm"
  "https://qcconprod.com/products/cures_sealers_main.cfm"
  "https://qcconprod.com/products/integral_colors_main.cfm"
  "https://qcconprod.com/products/overlays_main.cfm"
  "https://qcconprod.com/products/stains_dyes_main.cfm"
  "https://qcconprod.com/gallery/main.cfm"
)

for idx in "${!SEEDS[@]}"; do
  url="${SEEDS[$idx]}"
  curl -sL "$url" -o "$TMP_DIR/seed_${idx}.html"
done

python3 - "$TMP_DIR" <<'PY' > "$TMP_DIR/cfm_urls.txt"
import glob
import re
import sys
import urllib.parse

ROOT = "https://qcconprod.com/"
base_dir = sys.argv[1]
urls = set()

for path in glob.glob(f"{base_dir}/*.html"):
    with open(path, "r", errors="ignore") as f:
        html = f.read()
    for href in re.findall(r'href="([^"]+?\\.cfm[^"]*)"', html, flags=re.I):
        full = urllib.parse.urljoin(ROOT, href)
        if full.startswith(ROOT):
            urls.add(full.split("#")[0])

for url in sorted(urls):
    print(url)
PY

while read -r url; do
  [ -z "$url" ] && continue
  slug="$(printf "%s" "$url" | sed 's#[^A-Za-z0-9]#_#g')"
  curl -sL "$url" -o "$TMP_DIR/${slug}.html"
done < "$TMP_DIR/cfm_urls.txt"

python3 - "$TMP_DIR" <<'PY' > "$TMP_DIR/pdfs.txt"
import glob
import re
import sys
import urllib.parse

ROOT = "https://qcconprod.com/"
base_dir = sys.argv[1]
urls = set()

for path in glob.glob(f"{base_dir}/*.html"):
    with open(path, "r", errors="ignore") as f:
        html = f.read()
    for href in re.findall(r'href="([^"]+?\\.pdf[^"]*)"', html, flags=re.I):
        full = urllib.parse.urljoin(ROOT, href)
        if full.startswith(ROOT):
            parts = urllib.parse.urlsplit(full)
            encoded_path = urllib.parse.quote(parts.path, safe="/%")
            encoded = urllib.parse.urlunsplit(
                (parts.scheme, parts.netloc, encoded_path, parts.query, parts.fragment)
            )
            urls.add(encoded.split("#")[0])

for url in sorted(urls):
    print(url)
PY

mkdir -p "$OUT_DIR"

while read -r url; do
  [ -z "$url" ] && continue
  rel="${url#${ROOT}/}"
  target="${OUT_DIR}/${rel}"
  mkdir -p "$(dirname "$target")"
  curl -sL "$url" -o "$target"
done < "$TMP_DIR/pdfs.txt"

python3 - <<'PY' > "/Users/diegovirgen/qcconprod/app/qc-resources.json"
import json
import os
import urllib.parse

ROOT_DIR = "/Users/diegovirgen/qcconprod/public/qc-resources"
items = []

for root, _, files in os.walk(ROOT_DIR):
    for name in files:
        if not name.lower().endswith(".pdf"):
            continue
        full_path = os.path.join(root, name)
        rel = os.path.relpath(full_path, "/Users/diegovirgen/qcconprod/public")
        rel_url = "/" + rel.replace(os.sep, "/")
        if "%25" in rel_url:
            continue
        label = urllib.parse.unquote(name).replace(".pdf", "")
        items.append(
            {
                "href": rel_url,
                "label": label,
                "group": os.path.basename(os.path.dirname(full_path)),
            }
        )

items.sort(key=lambda x: (x["group"].lower(), x["label"].lower()))

with open("/Users/diegovirgen/qcconprod/app/qc-resources.json", "w") as f:
    json.dump(items, f, indent=2)
PY

echo "Downloaded $(wc -l < "$TMP_DIR/pdfs.txt") PDFs into $OUT_DIR"
