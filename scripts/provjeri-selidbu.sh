#!/usr/bin/env bash
#
# Provjera da selidba na novu domenu stvarno radi.
#
#   bash scripts/provjeri-selidbu.sh                 # provjerava uzivo
#   bash scripts/provjeri-selidbu.sh localhost:3000  # provjerava dev server
#
# Svaki redak mora biti 301 i voditi na istu putanju na novoj domeni.
# 302 je LOSE — Google ga cita kao privremeno i ne prenosi bodove.

set -u

CILJ="https://www.proclean.hr"
STARE=("procleanzg.com" "www.procleanzg.com" "proclean.hr")

PUTANJE=(
  "/"
  "/usluge/garaza"
  "/usluge/stubiste"
  "/usluge/prozori"
  "/usluge/izgradnja"
  "/usluge/poslovni-prostori"
  "/usluge/strojno"
  "/usluge/generalke"
  "/galerija"
  "/kontakt"
  "/reference/vukovarska-56"
  "/reference/novotel"
  "/reference/kalea-sajam-arena"
  "/reference/kalea-family-mall"
  "/reference/zf-event-bugatti-rimac"
  "/reference/cvjecarna-skrinjaric"
  "/reference/garderoba"
  "/politika-privatnosti"
  "/sitemap.xml"
  "/robots.txt"
  "/usluge/garaza?utm_source=google&utm_medium=cpc&gclid=TEST123"
)

if [ $# -ge 1 ]; then
  BAZA="http://$1"; echo "Provjeravam dev server na $1"
else
  BAZA=""; echo "Provjeravam uzivo"
fi
echo "Ocekivani cilj: $CILJ"
echo

ok=0; lose=0

provjeri() {
  local host="$1" putanja="$2" url
  if [ -n "$BAZA" ]; then url="$BAZA$putanja"; else url="https://$host$putanja"; fi

  local zag status lokacija
  zag=$(curl -s -o /dev/null -D - --max-time 15 -H "Host: $host" "$url" 2>/dev/null)
  status=$(printf '%s' "$zag" | grep -iE "^HTTP/" | tail -1 | awk '{print $2}')
  lokacija=$(printf '%s' "$zag" | grep -i "^location:" | tail -1 | tr -d '\r' | sed 's/^[Ll]ocation: *//')

  local ocekivano="$CILJ$putanja"

  # 301 i 308 su oba TRAJNA preusmjeravanja i Google ih tretira jednako.
  # 302 i 307 su PRIVREMENA — ona govore Googleu da zadrzi staru adresu,
  # pa se bodovi ne prenose. Zato ih ovdje racunamo kao gresku.
  if { [ "$status" = "301" ] || [ "$status" = "308" ]; } && [ "$lokacija" = "$ocekivano" ]; then
    printf '  \033[32mOK\033[0m   %s  %s%s\n' "$status" "$host" "$putanja"
    ok=$((ok+1))
  else
    printf '  \033[31mLOSE\033[0m %s  %s%s\n' "${status:-???}" "$host" "$putanja"
    printf '       dobio:    %s\n' "${lokacija:-(bez preusmjeravanja)}"
    printf '       ocekivao: %s\n' "$ocekivano"
    case "$status" in
      302|307) printf '       NAPOMENA: %s je PRIVREMENO preusmjeravanje. Mora biti 301 ili 308.\n' "$status" ;;
    esac
    lose=$((lose+1))
  fi
}

for host in "${STARE[@]}"; do
  echo "--- $host ---"
  for p in "${PUTANJE[@]}"; do provjeri "$host" "$p"; done
  echo
done

echo "--- nova domena ne smije preusmjeravati sama sebe ---"
for p in "/" "/usluge/garaza" "/kontakt"; do
  if [ -n "$BAZA" ]; then u="$BAZA$p"; else u="https://www.proclean.hr$p"; fi
  s=$(curl -s -o /dev/null -w "%{http_code}" --max-time 15 -H "Host: www.proclean.hr" "$u" 2>/dev/null)
  if [ "$s" = "200" ]; then
    printf '  \033[32mOK\033[0m   200  www.proclean.hr%s\n' "$p"; ok=$((ok+1))
  else
    printf '  \033[31mLOSE\033[0m %s  www.proclean.hr%s\n' "${s:-???}" "$p"; lose=$((lose+1))
  fi
done

echo
echo "=============================="
printf 'Uredu: %d   Problema: %d\n' "$ok" "$lose"
if [ "$lose" -gt 0 ]; then
  echo "NE prijavljuj preseljenje u Search Consoleu dok ovo nije sve zeleno."
  exit 1
fi
echo "Sve uredu. Sljedeci korak: Search Console -> Postavke -> Promjena adrese."
