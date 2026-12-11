# Humanizer audit: virtual-assistant-dental-insurance-verification-queue

Policy: plain-language-humanizer-2026-12-08
Skill commit: a32f24407364c74c812b43c15926d638bee1e072
Passes run in order: humanize, audit, final_fix.

## What the first pass changed

The first draft already used short lines, so the humanize pass focused on tight noun stacks and formal wording. It replaced "The work is small but wide" with "The work is small, but it adds up." It changed "a short fix list" to "a short list to fix" so the reader hears a plain action. It also trimmed "by its size alone" to "by size alone."

The pass kept the sheet terms where they carry meaning: eligibility, coordination of benefits, CDT Code, deductible, and annual maximum. Each one is explained in the sentence that uses it.

## What the audit checked

The audit read every heading and paragraph against the CM325 brief. It confirmed the four-part outline: the check itself, why the queue backs up, what a VA can own, and how to train and watch the work. It checked the exact six table fields, the exact daily summary prompt, and the exact FAQ question about training. It also confirmed the inline link to executive assistant staffing sits in the workflow section, not in a button.

The audit kept the authority boundary clear. A VA may open a portal, call a payer, save a reference number, and flag a gap. A VA may not decide clinical need, change a treatment plan, sign an appeal, or promise a final patient price.

## What final_fix changed

The final pass made two small wording repairs and left all facts, links, table rows, and section headings in place. It re-read the whole article for clarity and confirmed that each body paragraph holds two or three sentences.

A bounded follow-up removed the opening Markdown H1 that repeated the page title. The owner rules bar a duplicate article title as a body heading. Prose, facts, links, the table, and the section order did not change; the reviewed source now begins at the first H2.

A second bounded follow-up removed the internal phrase "from your brief" from the table setup. It referred to the assignment packet, not to the reader, so the sentence now says the table shows the six fields the team needs. The field list, sample rows, facts, links and headings are unchanged, and the Humanizer final hash was regenerated for the edited source.

## Facts preserved

- The ADA describes coordination of benefits and lists eligibility verification among its dental insurance resources.
- The ADA says the CDT Code supports consistent documentation of dental treatment.
- The ADA FAQ explains claim denials and EOB adjustments; the article does not claim denials are common, because the cited page makes no frequency claim.
- A second bounded follow-up removed the unsupported frequency claim "The ADA says claim denials and requests for more information are common." The paragraph now says a claim can be denied or sent back for more information. It keeps the queue point and drops the attribution the cited ADA page does not support.

A third bounded follow-up replaced the four-sentence training paragraph that repeated the FAQ question. The paragraph now runs two sentences: it lists the training topics and asks the team to check the first live rows. This keeps the training facts and fixes the owner paragraph-length check that the exact-commit rendered audit flagged.
- The ADA says dental practices are HIPAA covered entities and that the Privacy, Security, and Breach Notification Rules apply. Its FAQ warns that unsecured text or email of images can risk a breach.
- The CMS Medicare dental page is cited only for the public coverage context; the article does not claim Medicare covers routine dental care.
- The sample table uses invented patient rows and the exact six required fields.
- No statistic, ranking, client result, testimonial, or personal experience was added.

## Readability check

humanizer_gate.metrics on the final Markdown: 9.62 average words per sentence, estimated grade 3.40, no sentence over 25 words. All 15 headings were reviewed in order and no section was skipped.
