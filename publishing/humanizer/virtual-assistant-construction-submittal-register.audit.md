# Humanizer audit: virtual-assistant-construction-submittal-register

Policy: plain-language-humanizer-2026-12-08
Skill commit: a32f24407364c74c812b43c15926d638bee1e072
Passes run in order: humanize, audit, final_fix.

## What the first pass changed

The draft mixed long, formal sentences with short instructions. The humanize pass split the long lines at natural idea boundaries. It replaced formal wording such as "the choices your own team must keep" with plain phrasing. It also removed a repeated status explanation so each status word appears once.

The audit pass read every section against the sheet brief. It checked that the VA ownership boundary stays clear: the VA may update rows, send reminders, and flag gaps, but may not approve a submittal, change the design, or decide a substitution. It confirmed the required table columns, the sample report prompt, the internal link to executive assistant staffing, and the FAQ prompt are present.

The final_fix pass shortened the remaining noun stacks. Every body paragraph now holds two or three short sentences, except the one-line table field notes, which were not padded. Contractions and direct verbs were kept where they sound natural.

## Facts preserved

- UFGS 01 33 00 remains the example federal guide specification, and the register still links each item to the project schedule.
- The contract still sets the real register format and dates.
- CISA still supports multi-factor authentication as a second check.
- NIST access control guidance still supports least privilege.
- No statistic, ranking, client result, testimonial, or personal experience was added.
- The sample table still uses invented data and the exact six required fields.

## Readability check

humanizer_gate.metrics on the final Markdown: 8.72 average words per sentence, estimated grade 3.55, no sentence over 25 words. All headings were reviewed in order; no section was skipped.
