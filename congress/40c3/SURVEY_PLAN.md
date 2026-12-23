# Public questionnaire — proposed, **not live**

The objective is to identify **practical, actionable pain points** without steering respondents toward a cooperative. Avoid collecting handles or contact information by default.

## Survey questions / Fragen

1. **Rolle / Role** (optional): Nutzer:in / moderator:in / Admin / Entwickler:in / institution / other.
2. **Instanzgröße / Instance size** (optional rough bands): personal/small, medium, large, not applicable, prefer not to say. Do not demand exact user counts.
3. **Top challenge / Größte Belastung**: pick up to three from moderation, technical operations, security, accessibility/onboarding, funding, legal obligations, governance, other.
4. **Existing solution / Bereits vorhandene Lösung**: Which tools, people or initiatives already help? Free text, with warning not to paste secrets or private information.
5. **What's missing? / Was fehlt?** Short optional free text.
6. **Best response / Welche Antwort?** Improve existing OSS; peer support; shared paid service; legal templates/training; structural governance reform; uncertain.
7. **Non-delegable decisions / Nicht delegierbar**: moderation rules, data access, admin credentials, user identity, funds, other. Optional comments.
8. **Would you join a reversible 4–5-instance experiment? / Pilotinteresse**: yes / maybe / no / not applicable. **No automatic signup.**
9. **Critical objection / Wichtigster Einwand**: optional text.
10. **Consent / Teilnahme**: clear purpose and privacy notice; no survey submission before the responsible entity and backend are approved.

## Method note

A voluntary survey linked from a CCC/Mastodon/Matrix post is a **convenience sample**, not a representative survey of all instances or users. Publish response counts, recruitment channels, missing data and limitations; do not imply causal or population estimates.

## Technology decision

Compare an existing, self-hostable survey product (e.g. Nextcloud Forms or LimeSurvey) against requirements before custom development. Keep prototype answers local; do not roll out a server endpoint without the privacy gate in `docs/research/PUBLICATION_AND_PRIVACY.md`. The current public repo must contain question schemas and **aggregate releases only**, not submissions.
