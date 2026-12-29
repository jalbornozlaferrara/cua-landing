#!/usr/bin/env bash
# Arma la carpeta _sitio con lo único que se publica (páginas + assets).
# La usan Cloudflare Pages (comando de compilación) y el workflow de AWS.
set -euo pipefail
rm -rf _sitio
mkdir -p _sitio
cp index.html terminos.html ayuda.html _sitio/
cp -r assets _sitio/
cp infra/_headers _sitio/_headers
find _sitio -type f | sort
