# Humanizer audit: virtual-assistant-laboratory-equipment-service-renewal-pack

Policy: plain-language-humanizer-2026-12-08
Skill commit: a32f24407364c74c812b43c15926d638bee1e072

## Pass 1: humanize

I read the whole Markdown draft, heading by heading, before editing. The draft was already written in short, plain sentences, so the main work was removing staging and tightening the longest lines.

Tells found and fixed:

- Staged opener: "Here is a simple example." I cut it and started with the fact: "LAB-014 is a made-up plate reader."
- Repeated numbered openings across four paragraphs: "The first mistake...", "The second is...", "The third is...", "The fourth is...". I varied the sentence openings so the section reads like advice, not a form.
- Two long sentences that lifted the reading grade: the 20-word pack example and the 17-word vendor schedule sentence. I split both and kept every fact.
- Dense intro block with four sentences in one paragraph. I split it into two short paragraphs.
- A few inflated or wordy phrases ("service deal that no one reads", "renew or change the deal", "at least as often as the maker says"). I replaced them with shorter everyday wording while keeping the rule's meaning.

## Pass 2: audit

I read the full edited article again and checked each section against the brief:

- Primary phrase and intent: the exact phrase "laboratory equipment service renewal pack" appears in the intro, slug, and metadata. The article informs staffing buyers and stays on the assigned topic.
- Outline coverage: timely renewals, pack components, VA monthly tasks, and compliance/tracking all have full sections.
- Required asset: the table keeps the exact six fields Equipment ID, Service Due Date, Vendor Contact, Renewal Documents, VA Assigned, Renewal Status. The example prompt and FAQ prompt appear word for word.
- Facts: CLIA 42 CFR 493.1254 and 21 CFR 58.63 statements were checked against the eCFR text. No date, section number, or duty was changed during editing. No results, quotes, or first-person experience were added.
- Boundaries: the VA gathers facts and flags gaps. Signing, spending, and compliance judgment stay with the lab owner, director, or quality lead.
- Style: 2-3 sentence paragraphs, no em dashes, no bold labels in body prose, no raw Markdown pipes outside the real table, and one inline service link in the closing paragraph.
- Limitations: the article does not claim a benchmark, a measured workload, or a legal conclusion. It says some labs "may need" to meet CLIA rules.

## Pass 3: final_fix

I made the final fixes from the audit, then read the complete article one last time.

Final measured prose (humanizer_gate.metrics on the saved Markdown):

- Words: 1,139
- Sentences: 122
- Average sentence length: 9.34 words
- Estimated Flesch-Kincaid grade: 3.8
- Sentences over 25 words: 0

The pre-edit file was saved as `publishing/humanizer/virtual-assistant-laboratory-equipment-service-renewal-pack.before.md`. Every heading in the final Markdown was reviewed. No section was skipped. All factual claims, source URLs, table fields, prompts, and the internal link target were preserved.
