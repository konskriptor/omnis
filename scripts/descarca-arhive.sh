#!/usr/bin/env bash
# Descarca arhivele Kiwix din content/arhive.tsv. Se poate opri si relua oricand.
# Folosire: bash scripts/descarca-arhive.sh texte|video|toate
set -uo pipefail
GRUP="${1:-texte}"
case "$GRUP" in texte|video|toate) ;; *) echo "Alege: texte, video sau toate"; exit 2;; esac
AICI="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DEST="${ARHIVE_DIR:-$AICI/../arhive}"
BAZA="${KIWIX_URL:-https://download.kiwix.org/zim}"
mkdir -p "$DEST" && cd "$DEST" || exit 1
exec 9>.blocat; flock -n 9 || { echo "Descarcarea ruleaza deja."; exit 1; }
ok=0; rau=()
while IFS=$'\t' read -r grup mb cale titlu _; do
  [ -n "$cale" ] || continue
  [ "$GRUP" = toate ] || [ "$GRUP" = "$grup" ] || continue
  f="$(basename "$cale")"
  if [ -s "$f" ]; then echo "[exista]   $titlu"; ok=$((ok+1)); continue; fi
  liber=$(df -Pm . | awk 'NR==2{print $4}')
  if [ "$liber" -lt $((mb + 5000)) ]; then echo "[fara loc] $titlu: raman doar $liber MB"; rau+=("$titlu"); continue; fi
  echo "[$(date +%H:%M)] descarc $titlu ($mb MB)"
  if ! curl -fsSL --retry 5 --retry-delay 10 --connect-timeout 20 --speed-limit 1000 --speed-time 120 -C - -o "$f.part" "$BAZA/$cale"; then
    # un fisier .part deja complet da eroare la reluare; suma de control de mai jos decide
    [ -s "$f.part" ] || { echo "[eroare]   $titlu: nu s-a putut descarca"; rau+=("$titlu"); continue; }
  fi
  suma="$(curl -fsSL --retry 3 --connect-timeout 20 "$BAZA/$cale.sha256" | grep -oE '^[0-9a-f]{64}' || true)"
  if [ -z "$suma" ]; then
    # fara suma de control: acceptam doar daca marimea e exact cea anuntata de server
    asteptat="$(curl -fsSIL --connect-timeout 20 "$BAZA/$cale" | tr -d '\r' | awk 'tolower($1)=="content-length:"{n=$2} END{print n}')"
    if [ -n "$asteptat" ] && [ "$(stat -c %s "$f.part")" = "$asteptat" ]; then
      mv "$f.part" "$f"; chmod 644 "$f"; ok=$((ok+1)); echo "[gata]     $titlu (verificat doar dupa marime)"
    else echo "[incomplet] $titlu: ruleaza din nou ca sa continue"; rau+=("$titlu"); fi
    continue
  fi
  if [ "$(sha256sum "$f.part" | cut -d' ' -f1)" = "$suma" ]; then
    mv "$f.part" "$f"; chmod 644 "$f"; ok=$((ok+1)); echo "[gata]     $titlu"
  else echo "[incomplet] $titlu: ruleaza din nou ca sa continue"; rau+=("$titlu"); fi
done < "$AICI/content/arhive.tsv"
echo "=== TERMINAT: $ok gata, ${#rau[@]} cu probleme ==="
[ ${#rau[@]} -eq 0 ] || printf ' - %s\n' "${rau[@]}"
