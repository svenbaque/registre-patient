#!/bin/sh
# Copie les PDF triés des membres supérieur et inférieur (seules régions publiées, choix de Sven) (dossier privé) dans atlas/<page>.pdf, le dossier publié avec l'appli.
SRC="$HOME/Documents/RegistreBlocOperatoire-prive/Atlas anatomie"
DST="$(dirname "$0")/../atlas"
mkdir -p "$DST"
find "$SRC/08 Épaule et bras" "$SRC/09 Coude et avant-bras" "$SRC/10 Poignet et main" "$SRC/11 Hanche et cuisse" "$SRC/12 Genou et jambe" "$SRC/13 Cheville et pied" -name '*.pdf' | while read -r f; do
  page=$(basename "$f" | sed -E 's/^([0-9]+).*/\1/')
  cp "$f" "$DST/$page.pdf"
done
ls "$DST" | wc -l
