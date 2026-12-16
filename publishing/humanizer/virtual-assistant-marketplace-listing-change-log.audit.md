# Humanizer audit: virtual-assistant-marketplace-listing-change-log

Policy: plain-language-humanizer-2026-12-08
Skill commit: a32f24407364c74c812b43c15926d638bee1e072
Passes run: humanize, audit, final_fix

## Tells found in the pre-edit draft

1. Two body paragraphs ran past the 2-3 sentence rule: the buyer paragraph had 4 sentences and the change-management paragraph had 5. Both joined two ideas that belong in separate paragraphs.
2. One sentence about the internal staffing link was 32 words with the link text, which was too dense for the plain-language target.
3. The NIST sentence said a change should be approved "before work starts." The source is more exact: approval happens before staff make the change, after request, review, and test.
4. A repeated word pattern in the closing lines, "keeps your listing clear" and "clear owner," and a wordy date instruction, "in the same format every time."
5. The log-retention sentence shortened "log data" to "data," which was less precise than the cited NIST wording.

## Edits made in the final_fix pass

- Split both long paragraphs at their natural idea boundary, keeping every fact and the marketplace-transparency point.
- Rewrote the internal-link sentence as "If you need help with the page, [executive assistant staffing](...) can help you set the role and review path," and made "Share your log with the team from day one" the second sentence.
- Changed the NIST sentence to "recorded and approved before staff make it," matching the cited change-control steps.
- Changed "Record the date with the same format every time" to "Use the same date format every time."
- Changed the closing line to "keeps your listing accurate" to remove the repeated "clear."
- Added "log" before "data" in the retention answer so the sentence matches the cited NIST log-policy guidance.

## Facts, sources, and structure preserved

- NIST SP 800-128 Rev 1, section 3.3.2, says configuration changes are formally requested, recorded, evaluated, tested, and approved before they are implemented. The article states that a change should be recorded and approved before staff make it.
- NIST SP 800-92 says organizations should develop log management policies that define how long each type of log data must or should be preserved. The FAQ answer states that a log policy should say how long each type of log data is kept.
- The Git guide "About Version Control" says version control lets a team compare changes over time and see who last modified something. The tools section makes that claim.
- The required five table fields, the sample service-description row, the example prompt, and the FAQ prompt are all present and unchanged.
- The internal link to https://virtualassistantprovider.com/services/executive-assistant-staffing and its anchor text are present in the next-step section.
- Frontmatter, slug, title, description, date, image path, and every section heading are preserved in order. The made-up example row stays labeled as a sample. No experience, quote, measurement, or result was invented.

## Readability after edits

Average sentence length is 9.83 words, estimated grade is 3.8, and no sentence is over 25 words. The full article was read once more for clarity. Every body paragraph has 2 to 3 sentences, and no paragraph was padded.

## Final coverage check

One more final_fix edit added the brief's remaining secondary phrase in the marketplace-transparency paragraph: "Clear records build marketplace transparency and support clear client communication." The next sentence was trimmed to keep the paragraph at two sentences and the same facts. The mirrored rendered source in app/article-blog-dec15-2026.ts uses the same wording.
