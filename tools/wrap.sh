#!/bin/sh
# wrap a content file in an IIFE (idempotent)
for f in "$@"; do head -1 "$f" | grep -q '^(function' || { { echo '(function(){'; cat "$f"; echo '})();'; } > "$f.tmp" && mv "$f.tmp" "$f"; }; done
