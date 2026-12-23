#!/usr/bin/env bash
# Curated import of the previously generated, user-provided 40C3 ZIP.
# Does NOT push, commit, import research workbooks, or collect private data.
set -euo pipefail
if [[ $# -ne 1 || ! -f "$1" ]]; then
  echo "Usage: $0 /path/to/fediverse_congress_40c3_2026-12-23.zip" >&2
  exit 2
fi
root="$(git rev-parse --show-toplevel)"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
unzip -q "$1" -d "$tmp"
src="$tmp/fediverse_congress_40c3"
if [[ ! -f "$src/README.md" ]]; then
  echo "Unrecognized archive structure; aborting" >&2
  exit 2
fi
copy_if_present(){
  local input="$1" output="$root/congress/40c3/kit/$1"
  if [[ -f "$src/$input" ]]; then
    mkdir -p "$(dirname "$output")"
    cp "$src/$input" "$output"
    printf 'staged candidate: %s\n' "congress/40c3/kit/$input"
  fi
}
# Whitelist intentional **public-facing assets only**.
for p in \
 docs/briefing_freund.md \
 docs/fediverse_briefing_freund.pdf \
 docs/fediverse_briefing_freund.docx \
 docs/40c3_session_de_en.md \
 docs/forschung_ethik_und_evidenz.md \
 docs/zeitplan_40c3.md \
 content/mastodon_posts_de_en.md \
 content/interviewleitfaden.md \
 content/matrix_einladungen_de_en.md \
 content/survey_questions_de_en.json \
 ops/create_deck.js \
 ops/create_lightning.js \
 ops/create_briefing_doc.py \
 ops/umfrage_plattform_entscheidung.md \
 slides/fediverse_40c3_kurzpraesentation.pptx \
 slides/fediverse_40c3_kurzpraesentation.pdf \
 slides/fediverse_40c3_blitzpitch_3min.pptx \
 slides/fediverse_40c3_blitzpitch_3min.pdf \
 web/src/fediverse/index.njk \
 web/src/fediverse/en/index.njk \
 web/src/fediverse/interview/index.njk \
 web/src/fediverse/umfrage/index.njk
do
 copy_if_present "$p"
done
printf '\nImport candidates copied. MANUALLY review diff, attribution, licenses, privacy, and duplicates BEFORE git add/commit.\n'
printf 'Research workbooks, raw notes and source archives were deliberately excluded.\n'
