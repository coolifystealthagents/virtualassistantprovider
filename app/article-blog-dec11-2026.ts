import type { Publication } from './publication-manifest';

export const dec11BlogPublications: readonly Publication[] = [
  {
    publicationStatus: 'reviewed',
    kind: 'blog',
    slug: 'virtual-assistant-dental-insurance-verification-queue',
    title: 'Enhancing Dental Insurance Verification Queues with Virtual Assistants',
    description: 'Discover how virtual assistants can improve dental insurance verification queue management and reduce administrative burden.',
    published: '2026-12-11',
    readingMinutes: 6,
    heroImage: '/thumbnails/december-11/virtual-assistant-dental-insurance-verification-queue.webp',
    thumbnail: '/thumbnails/december-11/virtual-assistant-dental-insurance-verification-queue.webp',
    heroAlt: 'Enhancing Dental Insurance Verification Queues with Virtual Assistants',
    topic: 'Dental operations',
    layout: 'owner',
    relatedService: { href: '/services/executive-assistant-staffing', label: 'Executive assistant staffing' },
    relatedResource: { href: '/contact-us', label: 'Talk through your workflow' },
    intro: [
      'A dental office must check each patient\'s insurance before the visit. The check shows if the plan is active and what it will pay. A virtual assistant can help with this queue.',
      'This guide shows the steps. It also shows where a VA can help and where your team must decide. The goal is a clean list and fewer surprise bills.',
    ],
    banners: {
      top: {
        eyebrow: 'Start with one list',
        heading: 'Clear the insurance check before the chair fills.',
        body: 'A trained assistant can keep the queue current while your team keeps the clinical calls.',
        ctaLabel: 'Plan the role',
        ctaHref: '/contact-us',
      },
      middle: {
        eyebrow: 'Keep the queue moving',
        heading: 'Give every row one owner and one next step.',
        body: 'A daily check catches missing facts before a patient arrives.',
        ctaLabel: 'See the staffing option',
        ctaHref: '/services/executive-assistant-staffing',
      },
      bottom: {
        eyebrow: 'Next step',
        heading: 'Ready to take the queue off the front desk?',
        body: 'Bring your top plans, the status list, and the stop rules. We can help shape the role.',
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
        question: 'What training do virtual assistants need for dental insurance verification?',
        answer: 'They need training on your **top plans**, the **CDT codes** you use, the call script, and the stop list. Check their first live rows before they work alone.',
      },
      {
        question: 'Can a VA call a payer for me?',
        answer: 'Yes, if the payer allows it and your office gives a **named account**. The VA should log each call and the reference number.',
      },
      {
        question: 'Can a VA quote the patient\'s final cost?',
        answer: '**No.** The office should confirm the patient share after the plan processes the claim. A VA can gather the facts but not promise a price.',
      },
      {
        question: 'How many patients should a VA check each day?',
        answer: 'Start with **one small lane**, such as new patients for one provider. Add rows only after the sample check is clean.',
      },
    ],
    sources: [
      { label: 'ADA: Dental Insurance Frequently Asked Questions', href: 'https://www.ada.org/resources/practice/dental-insurance/dental-insurance-resources/dental-insurance-frequently-asked-questions' },
      { label: 'ADA: HIPAA resources for dental practices', href: 'https://www.ada.org/resources/practice/legal-and-regulatory/hipaa' },
      { label: 'ADA: The CDT Code', href: 'https://www.ada.org/publications/cdt' },
      { label: 'CMS: Medicare dental coverage', href: 'https://www.cms.gov/medicare/coverage/dental' },
    ],
    sections: [
      {
        id: 'what-the-check-covers',
        heading: 'What the check covers',
        paragraphs: [
          'A dental plan is a contract for benefits. Before a visit, staff confirm the patient is on the plan that day. They also check the plan\'s rules for the code the dentist plans to use.',
          'Staff look at the annual maximum, the deductible, and the percent the plan pays. They check waiting periods and limits on how often a service is covered. A crown may need a certain number of years between claims.',
          'Two plans can act as primary and secondary. The office must confirm the order before it sends a claim. The ADA calls this coordination of benefits.',
          'The CDT Code names each dental service. The ADA says the code helps keep records consistent. A wrong code can lead to a denial or a delay.',
        ],
      },
      {
        id: 'why-the-queue-backs-up',
        heading: 'Why the queue backs up',
        paragraphs: [
          'The work is small, but it adds up. Each patient may need a portal login, a phone call, or a fax. One missing member ID can stop the whole row.',
          'Plans change their rules. A plan may cover a service in January and deny it in July. Staff must check the date of service, not last year\'s note.',
          'The queue also grows at busy times. New patients book before their records arrive. The front desk then checks cover while the patient waits.',
          'The ADA says claim denials and requests for more information are common. Each one adds a new task to the same queue.',
        ],
      },
      {
        id: 'where-a-virtual-assistant-can-help',
        heading: 'Where a virtual assistant can help',
        paragraphs: [
          'A VA can own the repeat steps. That starts with a daily list of patients who need a check. The VA works the list in a set order.',
          'The VA can open the payer portal and confirm the plan is active. The VA saves the date, the person, and the reference number. If a portal is down, the VA marks the row and moves on.',
          'The VA can call the payer and read from a script. The script asks for the same facts every time. The VA writes the answer in plain words.',
          'The VA can flag a missing member ID or a date of birth that does not match. These flags give your team a short list to fix.',
          'The VA can prepare the next day\'s list. That helps the front desk start with the rows that need a call.',
        ],
      },
      {
        id: 'what-your-team-must-keep',
        heading: 'What your team must keep',
        paragraphs: [
          'Clinical choices stay with the dentist. A VA should not decide if a service is needed or change a treatment plan.',
          'The final cost quote stays with your team. A plan may pay a percent after a deductible. The office must check the real patient share.',
          'Appeals and disputes need a named owner. A VA can gather the claim, the note, and the denial letter. A person should review and sign the appeal.',
          'Keep a written stop list. It should name the tasks that need a person. Share it on day one.',
        ],
      },
      {
        id: 'a-simple-daily-workflow',
        heading: 'A simple daily workflow',
        paragraphs: [
          'Start the day with a short huddle. The VA reads the open rows and names the ones due today. The team confirms the order.',
          'Midday, the VA checks the rows that still wait on a payer. The VA logs each call and the next step.',
          'End of day, the VA sends a summary. Use this exact prompt: "Generate a daily summary of insurance verifications completed and pending".',
          'The summary should list what is done, what is waiting, and what needs a person. Keep the same three parts each day.',
          'If the queue grows past one person, [executive assistant staffing](https://virtualassistantprovider.com/services/executive-assistant-staffing) can help you shape the role. Add a second lane only after the first one is clean.',
        ],
      },
      {
        id: 'a-tracker-your-va-can-keep',
        heading: 'A tracker your VA can keep',
        paragraphs: [
          'Use one sheet with one row per patient. The table below uses fake data. It shows the six fields from your brief.',
        ],
        blocks: [
          {
            type: 'table',
            columns: ['Patient Name', 'Insurance Provider', 'Verification Status', 'Date Verified', 'VA Assigned', 'Notes'],
            rows: [
              ['Sample Patient A', 'Example Dental Plan', 'Called, waiting', '2026-12-11', 'Ana', 'Ref 4821; call back at 2 pm'],
              ['Sample Patient B', 'Example Health Plan', 'Done', '2026-12-11', 'Luis', 'Active; 80% after deductible'],
              ['Sample Patient C', 'Example Dental Plan', 'Needs a person', '2026-12-11', 'Ana', 'Member ID does not match'],
            ],
          },
          { type: 'paragraph', text: 'Keep the patient name as it appears on the plan. A nickname can cause a mismatch.' },
          { type: 'paragraph', text: 'The status should use a short list your team agrees on. Good choices are New, Called, Waiting, Done, and Needs a person.' },
          { type: 'paragraph', text: 'The date verified is the day someone got the answer. The VA assigned field names one owner. The notes field holds the reference number and the next step.' },
        ],
      },
      {
        id: 'train-the-va-on-your-rules',
        heading: 'Train the VA on your rules',
        paragraphs: [
          'Training starts with your top five plans. Show the portal, the phone tree, and the words your office uses.',
          'Have the VA read the plan\'s provider manual for each common plan. Then ask the VA to explain the limits in their own words.',
          'Use a sample batch with fake patients. Check every row before the VA works live. Fix the script when you find the same gap twice.',
          'The question "What training do virtual assistants need for dental insurance verification?" has a short answer. Teach the plans, the codes, the script, and the stop list. Then check real rows.',
        ],
      },
      {
        id: 'keep-patient-data-safe',
        heading: 'Keep patient data safe',
        paragraphs: [
          'A dental office is a covered entity under HIPAA. The ADA says the Privacy, Security, and Breach Notification Rules apply.',
          'Give the VA a named account. Do not share a login with the front desk.',
          'Turn on multi-factor authentication. Use a secure portal for records and images. The ADA warns that unsecured text or email can risk a breach.',
          'Give only the access the task needs. Start with view access and add more only after a review.',
          'Keep a change log. It should show who changed each row and when. A list without a log is hard to audit.',
        ],
      },
      {
        id: 'check-the-work',
        heading: 'Check the work',
        paragraphs: [
          'Track a few counts each week. Count rows done on time, rows sent back, and rows with no owner.',
          'Sample three finished rows. Check the plan, the date, and the note against the source.',
          'Watch for the same error twice. A repeat error points to a training gap or a bad script. Fix the cause, not just the row.',
          'Do not judge the queue by size alone. A short list with bad notes is worse than a longer list you can trust.',
        ],
      },
      {
        id: 'plan-your-next-step',
        heading: 'Plan your next step',
        paragraphs: [
          'Pick one plan and one provider for the first week. Write the script and the status list. Then let the VA work a small batch.',
          'Review the batch with the front desk. Keep what works and fix what does not. A small, clean start beats a big, messy launch.',
        ],
      },
    ],
  },
];
