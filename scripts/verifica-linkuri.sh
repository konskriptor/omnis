#!/usr/bin/env bash
# Verifica linkurile din ghiduri si din resurse. Afiseaza doar ce are probleme.
cd "$(dirname "$0")/.." || exit 1
{ grep -rhoE 'url: *https?://[^ ,}]+' content/ghiduri | sed -E 's/url: *//'; cut -f4 content/resurse.tsv; } | sed -E "s/^['\"]+//; s/['\"]+\$//" | sort -u > /tmp/omnis-linkuri.txt
echo "Verific $(wc -l < /tmp/omnis-linkuri.txt) linkuri..."
xargs -d '\n' -P 8 -I{} sh -c 'c=$(curl -sL -o /dev/null -m 20 -A "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/140 Safari/537.36" -w "%{http_code}" "$1"); [ "$c" = 200 ] || echo "$c $1"' _ {} < /tmp/omnis-linkuri.txt | sort
echo "Gata. 403 si 429 inseamna de obicei ca site-ul refuza robotii; 404 si 000 trebuie corectate."
