import type { Publication } from './publication-manifest';

export const dec10BlogPublications: readonly Publication[] = [
  {
    publicationStatus: 'reviewed',
    kind: 'blog',
    slug: 'virtual-assistant-construction-submittal-register',
    title: 'Optimizing Virtual Assistant Use for Construction Submittal Registers',
    description: 'Learn how virtual assistants can streamline construction submittal register management for improved project efficiency.',
    published: '2026-12-10',
    readingMinutes: 6,
    heroImage: '/thumbnails/december-10/virtual-assistant-construction-submittal-register.webp',
    thumbnail: '/thumbnails/december-10/virtual-assistant-construction-submittal-register.webp',
    heroAlt: 'Optimizing Virtual Assistant Use for Construction Submittal Registers',
    topic: 'Construction operations',
    layout: 'owner',
    relatedService: { href: '/services/executive-assistant-staffing', label: 'Executive assistant staffing' },
    relatedResource: { href: '/contact-us', label: 'Talk through your workflow' },
    intro: [
      'A submittal register is a tracking list for construction paperwork. It shows what your team sent, who reviewed it, and what happens next. A virtual assistant can keep that list clean and current.',
      'This guide shows where a VA fits. It also shows what your own team must keep. The goal is a list you can trust.',
    ],
    banners: {
      top: {
        eyebrow: 'Start with one lane',
        heading: 'Put one clean submittal lane in reach.',
        body: 'A trained assistant can keep the register current while your team keeps approvals.',
        ctaLabel: 'Plan the role',
        ctaHref: '/contact-us',
      },
      middle: {
        eyebrow: 'Keep the list moving',
        heading: 'Give every row one owner and one next date.',
        body: 'A weekly check catches gaps before a late package reaches the field.',
        ctaLabel: 'See the staffing option',
        ctaHref: '/services/executive-assistant-staffing',
      },
      bottom: {
        eyebrow: 'Next step',
        heading: 'Ready to take the register off your desk?',
        body: 'Bring the fields, the stop rules, and the review plan. We can help shape the role.',
        ctaLabel: 'Talk through the work',
        ctaHref: '/contact-us',
      },
    },
    related: [
      { href: '/blog/executive-assistant-philippines-article', label: 'Executive assistant Philippines: a safe hiring guide' },
      { href: '/blog/bookkeeping-philippines-article', label: 'Bookkeeping virtual assistant Philippines: safe hiring guide' },
      { href: '/blog/customer-service-philippines-article', label: 'Customer service virtual assistant Philippines: hiring and QA guide' },
    ],
    faq: [
      {
        question: 'How can virtual assistants ensure accuracy in submittal tracking?',
        answer: 'They use **one source file** and **one set of status codes**. They check each row against the spec and the schedule. They flag a gap instead of guessing.',
      },
      {
        question: 'What should a VA never do with a submittal register?',
        answer: 'A VA should not **approve a submittal**, change the design, or decide a substitution. Those steps belong to the named reviewer. The VA can prepare the packet and record the decision.',
      },
      {
        question: 'How many submittals should a VA handle at first?',
        answer: 'Start with **one lane** and a small set of rows. Add work only after the weekly report is clean. A narrow start makes errors easier to find.',
      },
    ],
    sources: [
      { label: 'UFGS 01 33 00: Submittal Procedures', href: 'https://www.wbdg.org/ffc/dod/unified-facilities-guide-specifications-ufgs/ufgs-01-33-00' },
      { label: 'CISA: More than a Password', href: 'https://www.cisa.gov/mfa' },
      { label: 'NIST SP 800-53 Rev. 5: Security and Privacy Controls', href: 'https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final' },
    ],
    sections: [
      {
        id: 'what-a-submittal-register-does',
        heading: 'What a submittal register does',
        paragraphs: [
          'A submittal is a package of project data. It may hold drawings, product data, samples, or test reports. A reviewer checks it against the contract.',
          'The register is the index for those packages. Each row names one item and the spec section. It also shows the send date and the result.',
          'Federal guide specs like UFGS 01 33 00 show one common model. There, each item links to the project schedule. A late package can delay a crew.',
          'Your contract sets the real rules. Use its format and dates.',
        ],
      },
      {
        id: 'why-the-list-slips',
        heading: 'Why the list slips',
        paragraphs: [
          'A register has many small parts. One missing owner can stall a row for days. One wrong date can make good work look late.',
          'People also use status words in different ways. Sent may mean the email left the office. Received may mean the reviewer opened it.',
          'A shared sheet can hide these gaps. Two people may edit the same row. The next person then works from a value no one checked.',
        ],
      },
      {
        id: 'what-a-virtual-assistant-can-own',
        heading: 'What a virtual assistant can own',
        paragraphs: [
          'A VA can keep the list clean. That work starts with a clear owner for each row. The VA checks the row against the spec and the schedule.',
          'The VA can send reminders before a due date. A short note to the right person can stop a late package. The VA logs the note and the reply.',
          'A weekly report is another good task. The VA groups open items by status and age. The report shows what needs a decision this week.',
          'The VA can flag missing files and blank owners. These flags give your team a short list to fix.',
        ],
      },
      {
        id: 'what-your-team-must-keep',
        heading: 'What your team must keep',
        paragraphs: [
          'Approval stays with your team. A VA should not mark an item approved or approved as noted. Those codes carry contract weight.',
          'A VA should not change the design or the scope. A substitution needs the person who owns that choice. The VA can prepare the packet and route it.',
          'Keep a written stop list. It should name the codes and topics that need a person. Share it on day one.',
        ],
      },
      {
        id: 'a-simple-weekly-workflow',
        heading: 'A simple weekly workflow',
        paragraphs: [
          'Start the week with a review. The VA checks new rows, due dates, and items with no owner. Any row with no owner goes to the project manager.',
          'Midweek, the VA sends reminders for items due in seven days. Each note names the item, the date, and the file needed. The VA records the send time.',
          'On Thursday, the VA updates status from the reviewer reply. If the reply is unclear, the row goes to a needs answer list. The VA does not guess.',
          'On Friday, the VA sends a short report. It lists items sent, items back, and items still open. It also names the oldest open item.',
          'If the lane grows past one person, [executive assistant staffing](https://virtualassistantprovider.com/services/executive-assistant-staffing) can help you shape the role. Keep the first lane small until the routine is stable.',
        ],
      },
      {
        id: 'a-table-your-va-can-update',
        heading: 'A table your VA can update',
        paragraphs: [
          'The table below uses sample data. It shows the fields a VA can keep current.',
        ],
        blocks: [
          {
            type: 'table',
            columns: ['Submittal ID', 'Description', 'Date Submitted', 'Status', 'Assigned VA', 'Follow-up Date'],
            rows: [
              ['SD-02-014', 'Door hardware shop drawings', '2026-12-02', 'Sent to reviewer', 'Ana', '2026-12-09'],
              ['SD-03-021', 'Roof drain product data', '2026-12-04', 'Needs a missing page', 'Luis', '2026-12-08'],
              ['SD-06-007', 'Concrete test report', '2026-12-05', 'Returned as noted', 'Ana', '2026-12-11'],
            ],
          },
          { type: 'paragraph', text: 'The ID should match the spec section and item number. Keep one ID per package so a resubmittal stays linked.' },
          { type: 'paragraph', text: 'Use the words from the spec in the description. A nickname only one person knows will cause errors.' },
          { type: 'paragraph', text: 'The submit date should be the date the reviewer received the file. Save the receipt when you can.' },
          { type: 'paragraph', text: 'Use your contract status codes. Add a short note when the code needs context.' },
          { type: 'paragraph', text: 'The assigned VA owns the next step. A row should have one owner at a time.' },
          { type: 'paragraph', text: 'The follow-up date is the next date someone must act. It should never be blank on an open row.' },
        ],
      },
      {
        id: 'a-prompt-you-can-reuse',
        heading: 'A prompt you can reuse',
        paragraphs: [
          'A short prompt can set the report format. Try this one: "Create a weekly update report summarizing pending submittals and their statuses."',
          'Ask for four parts. List new items, items due soon, items waiting, and items with a problem. Add the owner and next date.',
          'Keep the same order each week. A steady format is easier to scan. It also makes a real change easier to spot.',
        ],
      },
      {
        id: 'guardrails-for-access-and-accuracy',
        heading: 'Guardrails for access and accuracy',
        paragraphs: [
          'Give the VA a named account. Do not share a login with the project team. The log should show who changed each row.',
          'Turn on multi-factor authentication. CISA says a second check makes a stolen password less useful. Use it on email and file storage.',
          'Use the smallest access that fits the task. NIST access control guidance calls this least privilege. Start with view access.',
          'Keep a change log. It should show the old value, the new value, the editor, and the time. A list without a log is hard to audit.',
          'Review one finished row each week. Check the source file, the status, and the follow-up date. Fix the cause when you find the same error twice.',
        ],
      },
      {
        id: 'how-to-measure-progress',
        heading: 'How to measure progress',
        paragraphs: [
          'Track a few simple counts. Count items sent on time, items sent back, and open rows with no owner.',
          'Also track the age of open items. A row that sits for 30 days needs a decision, not another reminder.',
          'Do not use one all good status for the whole project. A clean count can hide a broken row. Check a sample against the source file.',
          'Look at rework too. If the same package comes back twice, the first review missed something. The fix may be a checklist or a clearer note.',
        ],
      },
      {
        id: 'start-with-one-small-lane',
        heading: 'Start with one small lane',
        paragraphs: [
          'Pick one spec section or one building area. Give the VA that lane and a named reviewer. Keep the rest of the list with your team.',
          'Run the lane for two weeks. Then check the counts and the sample rows. If the routine holds, add another lane.',
          'Keep the same fields and the same report. A stable routine is easier to teach and easier to audit.',
        ],
      },
    ],
  },
];
