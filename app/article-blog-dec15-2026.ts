import type { Publication } from './publication-manifest';

export const dec15BlogPublications: readonly Publication[] = [
  {
    publicationStatus: 'reviewed',
    kind: 'blog',
    slug: 'virtual-assistant-marketplace-listing-change-log',
    title: 'Virtual Assistant Marketplace Listing Change Log: Tracking Updates Efficiently',
    description: 'Learn how to efficiently track and manage changes in virtual assistant marketplace listings with practical change log strategies.',
    published: '2026-12-15',
    readingMinutes: 6,
    heroImage: '/thumbnails/december-15/virtual-assistant-marketplace-listing-change-log.webp',
    thumbnail: '/thumbnails/december-15/virtual-assistant-marketplace-listing-change-log.webp',
    heroAlt: 'Virtual Assistant Marketplace Listing Change Log: Tracking Updates Efficiently',
    topic: 'Virtual assistant marketplace listings',
    layout: 'owner',
    relatedService: { href: '/services/executive-assistant-staffing', label: 'Executive assistant staffing' },
    relatedResource: { href: '/contact-us', label: 'Talk through your workflow' },
    intro: [
      'A virtual assistant marketplace listing is your public service page. It shows what you do, your rates, and your hours. The page will change as your work grows.',
      'A change log is a simple record of each edit. It helps you and your buyers see what changed. It also keeps your team on the same page.',
    ],
    banners: {
      top: {
        eyebrow: 'Start with one listing',
        heading: 'Log each listing edit while it is fresh.',
        body: 'A simple row shows what changed, who approved it, and why.',
        ctaLabel: 'Plan your review path',
        ctaHref: '/contact-us',
      },
      middle: {
        eyebrow: 'Keep the record clear',
        heading: 'Give every change one clear owner.',
        body: 'Use the same five fields for every edit and check them each month.',
        ctaLabel: 'See the staffing option',
        ctaHref: '/services/executive-assistant-staffing',
      },
      bottom: {
        eyebrow: 'Next step',
        heading: 'Ready to hand off your listing?',
        body: 'Bring your current page and change log. We can help shape the role and first review.',
        ctaLabel: 'Talk through the work',
        ctaHref: '/contact-us',
      },
    },
    related: [
      { href: '/blog/executive-assistant-philippines-article', label: 'Executive assistant Philippines: a safe hiring guide' },
      { href: '/blog/customer-service-philippines-article', label: 'Customer service virtual assistant Philippines: hiring and QA guide' },
      { href: '/blog/bookkeeping-philippines-article', label: 'Bookkeeping virtual assistant Philippines: safe hiring guide' },
    ],
    faq: [
      {
        question: 'What is the best way to document changes in a virtual assistant marketplace listing?',
        answer: 'Use one dated row for each edit. Record the element, old and new value, reason, and approver. Keep the log in a shared file with a backup.',
      },
      {
        question: 'What should a change log entry include?',
        answer: 'Include the date, the listing element, the change, the reason, and the approving person. Those five fields match the table above. Leave no field blank.',
      },
      {
        question: 'Who should approve a listing change?',
        answer: 'Name one role or person who owns each kind of change. Rates, scope, and public promises should have a clear approver. A second person can check the row.',
      },
      {
        question: 'How long should I keep the log?',
        answer: 'Choose a simple rule and write it down. The NIST guide on log management says a log policy should state how long each type of log data is kept. Review the rule once a year.',
      },
    ],
    sources: [
      {
        label: 'NIST SP 800-128: Guide for Security-Focused Configuration Management of Information Systems',
        href: 'https://csrc.nist.gov/pubs/sp/800/128/upd1/final',
      },
      {
        label: 'NIST SP 800-92: Guide to Computer Security Log Management',
        href: 'https://csrc.nist.gov/pubs/sp/800/92/final',
      },
      {
        label: 'Git: About Version Control',
        href: 'https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control',
      },
    ],
    sections: [
      {
        id: 'what-a-listing-change-log-is',
        heading: 'What a listing change log is',
        paragraphs: [
          'A change log is a dated list of edits to your listing. Each row covers one change. It says what changed, why, and who approved it.',
          'The row can be short. One clear line is enough for a price update or a new skill. The log works like a paper trail for your profile.',
          'Buyers may read your listing months after a change. A clear history shows that you keep your page current.',
          'Your team can check the log before a call. It answers "What did we promise?" without a search through old files.',
        ],
      },
      {
        id: 'why-tracking-listing-changes-matters',
        heading: 'Why tracking listing changes matters',
        paragraphs: [
          'Small edits can change what a buyer expects. A new rate, a shorter reply time, or a new tool can shift the fit. A log ties each change to a date and an owner.',
          'The NIST guide for configuration management says a change should be recorded and approved before staff make it. The same rule helps a small service page. Write the request, check it, and record the approval.',
          'A change log also supports change management. That term means you plan a change, tell the right people, and check the result.',
          'Clear records build marketplace transparency and support clear client communication. Buyers see that your claims match your page, and your staff sees why a rate or scope changed.',
        ],
      },
      {
        id: 'best-practices-for-maintaining-change-logs',
        heading: 'Best practices for maintaining change logs',
        paragraphs: [
          'Keep one log for one listing. Add a new row for each edit. Do not rewrite old rows to match the current page.',
          'Use the same date format every time. Use the date the change went live, not the date you planned it.',
          'Name the exact element that changed. Say "service description" or "entry-level rate," not just "profile."',
          'Write the change in plain words. Include the old value and the new value when it helps. For a price edit, list both numbers.',
          'Give the real reason. A rate may rise because of a new tool or more scope. Note the cause so a later reader understands it.',
          'Save a copy of the old page when the change is large. A screenshot or a saved file can show what the buyer saw. Add its link to the log row.',
          'Keep the log easy to read. Use short labels and one row per edit. Do not mix team notes with buyer-facing copy.',
          'Name the person who said yes. One owner should approve each edit. If a manager can approve some changes, write that rule in the log guide.',
          'Keep private notes out of the public listing. The log is for your team, so it can hold source links and review notes. Share only what the buyer needs.',
          'Review the log each month. Look for missing approvals, blank reasons, and edits that broke a link. Fix the gap before it grows.',
          'Pick a safe owner. If the main writer leaves, a second person should know where the log lives. Store it in a shared place with backup access.',
          'Keep access small. Give edit rights to the people who own the page. Let other staff view the log if they need the history.',
        ],
      },
      {
        id: 'a-simple-table-for-listing-changes',
        heading: 'A simple table for listing changes',
        paragraphs: [
          'A good log has the same fields in every row. Use these five fields. They match a simple change request.',
        ],
        blocks: [
          {
            type: 'table',
            columns: ['Date of Change', 'Listing Element Changed', 'Description of Change', 'Reason for Change', 'Approved By'],
            rows: [
              ['2026-12-15', 'Service description', 'Changed "Inbox help" to "Inbox sorting and reply drafts for up to 2 hours a day"', 'The old line did not state scope or limits', 'Maya Chen, Operations Lead'],
            ],
          },
          { type: 'paragraph', text: 'Use this prompt to draft a sample row. Copy this line: "Show an example entry for a change log when updating a virtual assistant\'s service description."' },
          { type: 'paragraph', text: 'A good answer fills all five fields. It states the old claim and the new scope. It also names a real approver, so the row is ready to check.' },
        ],
      },
      {
        id: 'tools-and-templates-for-effective-change-logging',
        heading: 'Tools and templates for effective change logging',
        paragraphs: [
          'You do not need costly software to start. A shared spreadsheet with five columns works well. Lock the header row so no one edits the field names.',
          'A shared document works too. Add one line per change and date each entry. Use version history to see who edited the log itself.',
          'The Git guide on version control explains that version tools let a team compare changes over time and see who changed a file. This is useful if you keep the log as a file in a shared drive.',
          'Set simple reminders. A weekly note asks the owner to check new rows. A monthly task asks for a quick review.',
          'Build a small template page for your team. Add one example row and a short rule list. Keep the template in the same folder as the log.',
          'Make a backup. Export the log each month or keep it in a tool with version history. That protects the record if a file is lost.',
        ],
      },
      {
        id: 'plan-your-next-step',
        heading: 'Plan your next step',
        paragraphs: [
          'Start with one listing and one week. Add a row each time you edit the page. At the end of the week, check which rows lack a reason or an approver.',
          'If you need help with the page, [executive assistant staffing](https://virtualassistantprovider.com/services/executive-assistant-staffing) can help you set the role and review path. Share your log with the team from day one.',
          'A small habit now keeps your listing accurate. It also gives every future update a clear owner.',
        ],
      },
    ],
  },
];
