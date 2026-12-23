# Content Review — Human Language and Organizational Cases

Date: 2026-12-23

## Scope

Editorial revision of the DE/EN Fediverse website copy, with particular focus on natural language and the section formerly titled “Echte Beispiele statt Organisationsromantik” / “Real cases, not cooperative mythology”.

## Findings

- The earlier introduction used polished project language that sounded more abstract than conversational.
- The organizational cards named initiatives but did not explain why each one appeared, what could be learned, or where the model might fail.
- The research itself already contained those distinctions; the website did not expose them clearly enough.

## Actions taken

- Rewrote the DE/EN introductions in more direct, concrete language.
- Renamed the case section to focus on learning rather than admiration.
- Expanded all ten cases with three plain-language prompts:
  - Why is this example here?
  - What can we learn?
  - Where might it fail?
- Kept source statements separate from transfer hypotheses and limitations.
- Updated the corresponding working-notes Draft PR #5 on branch `feat/fediverse-commons`.

## Validation

- Source `npm run check`: passed.
- Source `npm run build`: passed.
- Working-notes build: passed.
- DE and EN each contain all ten expanded case cards.
- Draft PR branch updated to commit `05d2301`.

## Open risks

- The copy now contains substantially more text per card; mobile layout and scanability need human review.
- The prose is less promotional, but community readers should still challenge whether the selected cases are useful or incomplete.

## Next steps

1. Review the expanded cards in a real browser at desktop and mobile widths.
2. Ask whether any case should be removed, split or replaced.
3. Keep the case section explicitly provisional until the source and community review is complete.
