#!/bin/sh
# Copie les PDF triés (dossier privé) dans atlas/<page>.pdf, le dossier publié avec l'appli.
SRC="$HOME/Documents/RegistreBlocOperatoire-prive/Atlas anatomie"
DST="$(dirname "$0")/../atlas"
mkdir -p "$DST"
find "$SRC" -name '*.pdf' | while read -r f; do
  page=$(basename "$f" | sed -E 's/^([0-9]+).*/\1/')
  cp "$f" "$DST/$page.pdf"
done
ls "$DST" | wc -l
