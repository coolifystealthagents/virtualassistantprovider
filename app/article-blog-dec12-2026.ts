import type { Publication } from './publication-manifest';

export const dec12BlogPublications: readonly Publication[] = [
  {
    publicationStatus: 'reviewed',
    kind: 'blog',
    slug: 'virtual-assistant-freight-damage-claim-evidence-pack',
    title: 'Building a Virtual Assistant Freight Damage Claim Evidence Pack',
    description: 'Explore how virtual assistants can efficiently assemble evidence packs to support freight damage claims.',
    published: '2026-12-12',
    readingMinutes: 6,
    heroImage: '/thumbnails/december-12/virtual-assistant-freight-damage-claim-evidence-pack.webp',
    thumbnail: '/thumbnails/december-12/virtual-assistant-freight-damage-claim-evidence-pack.webp',
    heroAlt: 'Building a Virtual Assistant Freight Damage Claim Evidence Pack',
    topic: 'Logistics support',
    layout: 'owner',
    relatedService: { href: '/services/executive-assistant-staffing', label: 'Executive assistant staffing' },
    relatedResource: { href: '/contact-us', label: 'Talk through your workflow' },
    intro: [
      'A lost or damaged load can turn into a paper chase. One missing photo or claim number can slow the whole claim.',
    ],
    banners: {
      top: {
        eyebrow: 'Start with one claim',
        heading: 'Build one clean pack before the clock runs out.',
        body: 'A trained assistant can gather the files while your claims owner keeps the decisions.',
        ctaLabel: 'Plan the role',
        ctaHref: '/contact-us',
      },
      middle: {
        eyebrow: 'Keep the file moving',
        heading: 'Give every claim one owner and one next step.',
        body: 'A daily check catches a missing photo or report before the carrier deadline.',
        ctaLabel: 'See the staffing option',
        ctaHref: '/services/executive-assistant-staffing',
      },
      bottom: {
        eyebrow: 'Next step',
        heading: 'Ready to take the paperwork off your desk?',
        body: 'Bring one open claim and the carrier reply. We can help shape the role.',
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
        question: 'What types of evidence should virtual assistants gather for freight damage claims?',
        answer: 'A VA should gather the **written claim**, **bill of lading**, **delivery receipt**, **photos**, **inspection report**, **invoice or value proof**, and the **message log**. They should also record the carrier\'s **claim number** and each reply date.',
      },
      {
        question: 'Can a virtual assistant file the claim?',
        answer: 'A VA can prepare the pack and draft the claim. Your claims owner should review and sign it. The claim asks for money, so a person with authority should own the final send.',
      },
      {
        question: 'How long does a carrier have to answer?',
        answer: 'Under 49 CFR 370.5, a carrier must acknowledge a proper written claim within **30 days**. Under 49 CFR 370.9, it must pay, decline, or offer a firm compromise within **120 days**. If the file stays open, it must send a status note every **60 days**.',
      },
    ],
    sources: [
      { label: 'eCFR: 49 CFR Part 370, loss and damage claims', href: 'https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-370' },
      { label: '49 U.S.C. 14706, Carmack Amendment liability', href: 'https://www.govinfo.gov/link/uscode/49/14706' },
    ],
    sections: [
      {
        id: 'what-a-freight-damage-claim-is',
        heading: 'What a freight damage claim is',
        paragraphs: [
          'A freight damage claim asks a carrier to pay when freight is lost or hurt on the way. A complaint is not a claim. A claim asks for money.',
          'For interstate truck moves, 49 CFR Part 370 sets the steps a carrier must follow. It covers claims for loss, damage, injury, or delay to freight.',
          'The Carmack Amendment, found at 49 U.S.C. 14706, sets the federal rules for who pays. The bill of lading and the contract can add terms.',
          'Ask your claims owner to check the right steps for each load.',
        ],
      },
      {
        id: 'photos-alone-are-not-a-claim',
        heading: 'Photos alone are not a claim',
        paragraphs: [
          'This is the part many teams miss. Photos, bad-order notes, and inspection reports do not count as a claim by themselves. 49 CFR 370.3(c) says so.',
          'A claim must be in writing. It must name the shipment and say the carrier is responsible.',
          'It must also ask for a set amount of money or a clear way to work it out. 49 CFR 370.3(b) lists those three parts.',
          'So you need two layers. One layer shows what happened to the freight.',
          'The other layer is the written claim. Keep both in one folder, with clear labels.',
        ],
      },
      {
        id: 'the-clock-starts-at-receipt',
        heading: 'The clock starts at receipt',
        paragraphs: [
          'The carrier must answer a proper written claim within 30 days. It can skip the note only if it already paid or said no in that time. 49 CFR 370.5(a) states this rule.',
          'The carrier must pay, say no, or make a firm settlement offer within 120 days. If the file is still open, it must send a written status note every 60 days. 49 CFR 370.9(a) states this rule.',
          'A late reply does not mean you can stop. Keep a date log. Your VA can track the 30, 120, and 60-day marks so your claims owner can act in time.',
        ],
      },
      {
        id: 'the-evidence-you-need',
        heading: 'The evidence you need',
        paragraphs: [
          'Build one folder for each claim. Put the carrier\'s claim number in every file name. A good first pack has seven parts.',
        ],
        blocks: [
          {
            type: 'checklist',
            items: [
              'The written claim. Name the shipment, the harm, and the amount.',
              'The bill of lading. It shows the contract, the route, and the freight.',
              'The delivery receipt. Note any damage or short count at the dock.',
              'Photos. Take a wide shot first, then close shots, then the label.',
              'The inspection report. Save the report number and the inspector\'s name.',
              'The invoice or value proof. 49 CFR 370.7(b) lists the bill of lading, freight charges, and invoice as support.',
              'The message log. Keep every carrier note, claim number, and promise.',
            ],
          },
          { type: 'paragraph', text: 'Keep copies in the folder. Keep the originals in a safe place.' },
          { type: 'paragraph', text: 'If a fact is missing, write "unknown" and name the person who can fill it in. Do not guess.' },
        ],
      },
      {
        id: 'a-tracker-your-va-can-keep',
        heading: 'A tracker your VA can keep',
        paragraphs: [
          'Use one row for each claim. The table below uses fake data. It shows the six fields the team needs.',
        ],
        blocks: [
          {
            type: 'table',
            columns: ['Claim ID', 'Date of Damage', 'Photographic Evidence', 'Inspection Report', 'VA Assigned', 'Claim Status'],
            rows: [
              ['CLM-1042', '2026-12-03', 'Folder link; 14 photos', 'Requested', 'Ana', 'Pack ready'],
              ['CLM-1043', '2026-12-05', 'Folder link; 9 photos', 'RPT-8821', 'Luis', 'Waiting on carrier'],
              ['CLM-1044', '2026-12-06', 'Folder link; 6 photos', 'Missing', 'Ana', 'Needs a person'],
            ],
          },
          { type: 'paragraph', text: 'The claim ID comes from the carrier. Write it on every page. The date of damage is the delivery date or the day the harm was found.' },
          { type: 'paragraph', text: 'The photo field can hold a folder link and a photo count. The inspection field holds the report number or the word "requested." The VA assigned field names one owner for the row.' },
          { type: 'paragraph', text: 'Use a short list for claim status. Good choices are New, Pack ready, Sent, Waiting, Needs a person, and Closed.' },
        ],
      },
      {
        id: 'where-a-virtual-assistant-helps',
        heading: 'Where a virtual assistant helps',
        paragraphs: [
          'A VA can own the repeat steps. Start with a daily list of open claims. Each row shows the next step and the due date.',
          'The VA can pull the bill of lading and the delivery receipt. They can label photos by date and claim number. They can ask the carrier for the inspection report and save the reply.',
          'The VA can draft the written claim from a template. Your claims owner checks it and signs it.',
          'The VA can also ask for a status update and log the answer. The timeline stays current, but the VA does not own the result.',
          'Clear limits matter. The VA gathers facts and keeps the file clean. They do not admit fault, promise payment, accept a settlement, or speak for the company in a legal fight.',
        ],
      },
      {
        id: 'what-your-va-must-not-decide',
        heading: 'What your VA must not decide',
        paragraphs: [
          'Fault is a legal call. A VA should not say in public that the carrier caused the harm. They should not sign a release or give up a right.',
          'Money is a second limit. A VA can list the invoice value and the repair estimate. They cannot approve a discount, a partial payment, or a final number.',
          'Private data is a third limit. Keep medical, employee, or customer data out of the claim folder unless the claims owner says the claim needs it. Share only what the review needs.',
          'When a row hits a limit, the VA marks it Needs a person. The named owner gets a short question and a due date.',
        ],
      },
      {
        id: 'best-practices-for-a-clean-claim',
        heading: 'Best practices for a clean claim',
        paragraphs: [
          'Use plain facts: dates, names, and amounts. Keep one timeline that starts at pickup and ends with the latest carrier note.',
          'Send the claim to the carrier named on the bill of lading. Ask for the claim file number and use it on every later message.',
          'Check the pack before it goes out. A second person should confirm the shipment ID, the amount, and the attachments. Fix a missing page before you send.',
          'Log every reply. Note who said what and when. If the carrier asks for more, add it to the same folder and update the timeline.',
          'Keep the tone calm. Do not call the carrier careless.',
          'Do not guess at cause. A calm, complete file is easier to review.',
        ],
      },
      {
        id: 'train-the-va-with-one-checklist',
        heading: 'Train the VA with one checklist',
        paragraphs: [
          'Give the VA one page with the steps, the stop list, and the names of the claim owners. Then practice on two closed claims.',
          'You can give your VA this exact prompt: Prepare an evidence pack checklist for a freight damage claim.',
          'The answer should list the seven parts and name any missing facts. Check it against a real file.',
          'Sample three of the VA\'s first packs. Look for a wrong claim number, a missing date, or a photo with no label. If you see the same gap twice, fix the template.',
        ],
      },
      {
        id: 'plan-your-next-step',
        heading: 'Plan your next step',
        paragraphs: [
          'Pick one open claim this week. Build the seven-part pack and check it against the table. Then put the first reply date on the calendar.',
          'If the work grows past one person, [executive assistant staffing](https://virtualassistantprovider.com/services/executive-assistant-staffing) can help you shape the role. Start with one lane and one reviewer.',
        ],
      },
    ],
  },
];
