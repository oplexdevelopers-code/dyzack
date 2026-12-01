// Per-product Privacy Notice, Terms of Use and Security & Privacy pages.
// Shared commitments mirror the site-wide /privacy, /terms and /security pages;
// each product adds only what is specific to it. No asset imports: also loaded by the build.
import { apps, type DxApp } from './apps'

export interface LegalSection {
  heading: string
  body: string[]
}

export type LegalDoc = 'privacy' | 'terms' | 'security'
export const LEGAL_DOCS: LegalDoc[] = ['privacy', 'terms', 'security']
export const LEGAL_UPDATED = 'December 2026'

interface ProductLegal {
  /** Whose personal data the product typically holds. */
  people: string
  /** Categories of data the product processes. */
  data: string[]
  /** Higher-risk data and how it is handled. */
  sensitive: string[]
  /** What the data is used for. */
  purpose: string
  /** True where Marvin / AI-assisted features read customer content. */
  ai: boolean
  /** Customer responsibilities specific to this product. */
  responsibilities: string[]
  /** Product-specific safeguards (all grounded in shipped features). */
  safeguards: string[]
  /** Personal/household product: Dyzack is controller, not processor. */
  consumer?: boolean
}

const P: Record<string, ProductLegal> = {
  dxlink: {
    people: 'your staff, contractors and any external guests you invite to a channel',
    data: [
      'Profile and directory details — name, role, team, work email and phone number.',
      'Messages, channel posts, private conversations, files, tasks, calendar entries and announcements.',
      'Voice and video meeting and conference-call activity, and read receipts for Echo broadcasts.',
      'Device, notification and sign-in information needed to deliver messages and keep accounts secure.',
    ],
    sensitive: [
      'People may share sensitive information in conversations. DxLink treats all message content as confidential: it is encrypted, visible only to the members of that conversation or channel, and never read by Dyzack except where you ask us to for support or the law requires it.',
    ],
    purpose: 'to deliver communication, collaboration and broadcast features to your organisation, including evidencing who has read an Echo announcement',
    ai: false,
    responsibilities: [
      'Tell your people that DxLink is your organisation’s communication tool, that messages are retained and searchable, and that read receipts are recorded for Echo announcements.',
      'Remove access promptly when someone leaves. DxLink removes a departing member’s access when their account is suspended, and you control what happens to their messages under your retention settings.',
      'Only invite external guests you are entitled to share information with.',
    ],
    safeguards: [
      'Encrypted messaging, with conversations visible only to their members.',
      'Read receipts for Echo announcements — an evidential record of who read what, and when.',
      'Access removed when a member’s account is suspended, so leavers take nothing with them.',
      'External guests limited to the single channel they are invited to.',
    ],
  },
  dxhr: {
    people: 'your employees, job applicants, former employees and their referees and emergency contacts',
    data: [
      'Employee records — identity and contact details, job, contract, salary, bank details for payroll, and emergency contacts.',
      'Recruitment and onboarding — applications, references, offer letters, contracts and right-to-work checks.',
      'DBS check details, training, competency, supervision and appraisal records.',
      'Leave, absence, sickness, disciplinary, grievance and exit records.',
    ],
    sensitive: [
      'DxHR can hold special category data (such as health information recorded with sickness absence) and criminal-records information (DBS checks). Your organisation, as controller, must have a lawful basis and an appropriate condition for processing it. DxHR restricts this information to roles you authorise, and every access is logged.',
    ],
    purpose: 'to manage the employment relationship on your behalf — recruitment, onboarding, records, training, supervision, absence, performance and exits',
    ai: true,
    responsibilities: [
      'Provide your staff and applicants with your own employee privacy notice explaining how you use DxHR.',
      'Make sure you have a lawful basis for any special category or criminal-records data you record, and restrict it to the roles that need it.',
      'Decide how long records are kept after employment ends, in line with your legal obligations.',
    ],
    safeguards: [
      'Role-based access — a manager sees their team, HR sees what HR needs, and sensitive fields are restricted further.',
      'DBS and training expiry tracking, so compliance information does not quietly lapse.',
      'Supervision and training records filed into DxDocs with a full audit trail, ready for inspection.',
      'Access removed when someone leaves, with their employment history retained only as you choose.',
    ],
  },
  dxtime: {
    people: 'your staff and workers who clock in, and the managers who schedule and approve their time',
    data: [
      'Account and contact details, contracted hours, rota and shift assignments.',
      'Clock-in and clock-out times, timesheets, approvals, leave requests and sick leave.',
      'Location data — GPS position recorded to verify clock events and, where your organisation enables it, live workforce location during shifts.',
      'Emergency assistance alerts, incident reports and team messages.',
    ],
    sensitive: [
      'Location data is personal and can be intrusive. DxTime records location to verify attendance and keep lone workers safe, and only within the scope your organisation configures. It is not designed to track people outside their working time.',
      'Sick leave records can include health information, which is restricted to the roles you authorise.',
    ],
    purpose: 'to schedule shifts, verify and record attendance, run timesheets for payroll and protect lone workers',
    ai: false,
    responsibilities: [
      'Tell your workers clearly when and why location is collected, and configure live tracking only where it is necessary and proportionate.',
      'Make sure emergency assistance is supported by your own lone-working procedures. The emergency button raises an alert to the people you designate; it does not contact the emergency services.',
      'Review and approve timesheets before relying on them for payroll.',
    ],
    safeguards: [
      'GPS verification on clock events, giving an attendance record that is hard to dispute.',
      'Location visible only to the managers and roles your organisation authorises.',
      'Shift approvals and timesheet history kept with a full audit trail.',
      'Emergency alerts and incident reports routed to designated responders.',
    ],
  },
  dxfinance: {
    people: 'your staff who use the platform, and the customers, suppliers and employees that appear in your financial records',
    data: [
      'Invoices, bills, receipts and other financial documents you upload or forward.',
      'Bank transactions and balances, ledgers, budgets, VAT records and management accounts.',
      'Payroll information — employee names, pay, tax and National Insurance details and bank details.',
      'Customer and supplier names, contact details and payment history used for credit control.',
    ],
    sensitive: [
      'Financial and payroll data is confidential. Access is limited to the roles you authorise, and every financial movement is recorded in an audit trail.',
    ],
    purpose: 'to keep your books — capturing documents, reconciling bank accounts, running payroll and VAT, chasing what is owed and reporting on your finances',
    ai: true,
    responsibilities: [
      'Review the outputs DxFinance prepares. It automates bookkeeping; it does not provide regulated financial, tax or accounting advice, and your directors and accountant remain responsible for your accounts and filings.',
      'Make sure the financial data you connect or upload is accurate and that you are entitled to process it.',
      'Accountancy practices and payroll bureaux managing client companies need a separate agreement — please contact us.',
    ],
    safeguards: [
      'A complete audit trail of every financial movement and change.',
      'Role-based access for directors, controllers and managers.',
      'Automated alerts on unusual movements and tight cash positions.',
      'Year-end and management reporting generated from the same audited records.',
    ],
  },
  dxdocs: {
    people: 'your staff who read, acknowledge, approve and sign documents, and anyone named in forms and inspection records',
    data: [
      'Your organisation profile — what you do, your industry, roles and terminology — used to create tailored documents.',
      'Policies, procedures, forms, inspections and compliance documents, with their versions and review dates.',
      'Staff acknowledgements, knowledge-check results, approvals and electronic signatures.',
      'Audit trails of who viewed, changed, approved or signed each document, and when.',
    ],
    sensitive: [
      'Forms and inspection records can contain information about people you support or employ. DxDocs restricts access by role and logs every view and change.',
    ],
    purpose: 'to create, manage and evidence your policies and compliance documents, and to monitor for legislative and regulatory changes that may affect them',
    ai: true,
    responsibilities: [
      'Review and approve every document before adopting it. DxDocs prepares tailored drafts and flags documents that may be affected by legislative or regulatory change, but it does not provide legal advice and nothing changes without your approval.',
      'Make sure each policy reflects how your organisation actually operates.',
      'Assign the right people to approve, acknowledge and sign documents.',
    ],
    safeguards: [
      'Version control — every change tracked, every previous version retained.',
      'Electronic signatures and staff acknowledgements with a full audit trail.',
      'Controlled review: nothing is changed without your approval.',
      'Review-date and expiry monitoring with automated reminders.',
    ],
  },
  dxprop: {
    people: 'your team, your tenants and leaseholders, and the contractors who carry out work',
    data: [
      'Property, unit, asset and lease records, and rent payment history.',
      'Tenant and leaseholder names and contact details, and the maintenance requests they report — including photos and voice notes.',
      'Contractor details, work orders, quotes, approvals and completion evidence such as photos and video.',
      'Compliance certificates, inspection records and maintenance history.',
    ],
    sensitive: [
      'Photos, video and voice notes taken inside homes can capture people and personal belongings. They are used only to manage the reported issue and are visible only to the people involved in that job.',
    ],
    purpose: 'to manage your portfolio — tenancies, rent, maintenance, contractors, compliance and reporting',
    ai: true,
    responsibilities: [
      'Tell your tenants and contractors how their information is used in DxProp.',
      'Remain responsible for your legal obligations as a landlord or managing agent. DxProp tracks compliance certificates and renewals to help you stay compliant; it does not replace the inspections and certificates the law requires.',
      'Approve budgets and work before money is spent.',
    ],
    safeguards: [
      'Every job tracked from report to resolution with a full audit history.',
      'Budgets approved before work starts, not after.',
      'Contractors see only the jobs assigned to them; tenants see only their own requests.',
      'Compliance certificate tracking with alerts before anything lapses.',
    ],
  },
  dxkey: {
    people: 'you, and the family members and advisers you choose to share with',
    data: [
      'Your account details and the people you add to your household or business plan.',
      'Documents you forward, upload or photograph — such as insurance policies, passports, contracts, bills and renewals — and the details read from them: people, dates, amounts and relationships.',
      'Credentials and records you choose to store, including digital wills and estate records.',
      'Access logs showing who viewed what, and when, and the permissions you grant.',
    ],
    sensitive: [
      'DxKey is built to hold your most sensitive records — identity documents, financial records and credentials. They are encrypted, protected by multi-level permissions, and every access is logged so you can see exactly who saw what.',
      'Nothing is shared with family members or advisers unless you choose to share it.',
    ],
    purpose: 'to file, connect and monitor your records, warn you before anything expires, and complete the administration you authorise',
    ai: true,
    consumer: true,
    responsibilities: [
      'Only upload documents and credentials you are entitled to hold, and only share with people you trust.',
      'Keep your sign-in secure. One leaked password should open nothing, so turn on every protection offered.',
      'Digital wills and estate records help you organise your affairs; they are not a substitute for a will made and witnessed in line with the law. Take professional advice where needed.',
      'Check pre-filled forms and authorised actions before relying on them — you approve, DxKey acts.',
    ],
    safeguards: [
      'Encrypted document and credential storage.',
      'Multi-level permissions, with access logs showing who saw what, and when.',
      'A tamper-evident audit trail of every action taken on your behalf.',
      'Authorised approvals — anything uncertain waits in your exception queue for a decision.',
    ],
  },
  dxvoice: {
    people: 'the people who call your business, and your team members who receive messages and handovers',
    data: [
      'Caller details — name, phone number and the information callers choose to give.',
      'Call recordings, transcripts and call summaries.',
      'Messages, appointment bookings, complaints and concerns captured during calls.',
      'Your business information, greeting, rules and availability used to answer calls.',
    ],
    sensitive: [
      'Every conversation is recorded so you have a usable record of what happened. Callers may share sensitive information; recordings and transcripts are restricted to the roles you authorise.',
      'DxVoice converses naturally but does not pretend to be human.',
    ],
    purpose: 'to answer your calls 24/7, answer approved questions, take messages, book appointments, capture complaints and escalate to your team when human judgement is needed',
    ai: true,
    responsibilities: [
      'Tell callers that calls are recorded and answered by an AI assistant — for example in your greeting — and include DxVoice in your own privacy notice.',
      'Approve the questions DxVoice may answer and keep your business information accurate. DxVoice answers only from the information you approve.',
      'Act on escalations and messages promptly. DxVoice is not an emergency service.',
    ],
    safeguards: [
      'Answers limited to the questions and information you approve.',
      'Automatic escalation to the right person when judgement is required.',
      'Recordings and transcripts visible only to authorised roles.',
      'Custom rules controlling what DxVoice may say and do.',
    ],
  },
}

const by = (id: string): [DxApp, ProductLegal] | null => {
  const a = apps.find((x) => x.id === id)
  return a && P[id] ? [a, P[id]] : null
}

const CONTACT = 'hello@dyzack.com'

function privacy(a: DxApp, p: ProductLegal): LegalSection[] {
  return [
    {
      heading: 'Who this notice covers',
      body: p.consumer
        ? [
            `This notice explains how ${a.name} handles the information of ${p.people}. For personal and household plans, Dyzack is the controller of your account information and processes the records you store only to provide ${a.name} to you.`,
            `Where ${a.name} is used by a business, that business is the controller of its records and Dyzack acts as its processor under a data processing agreement.`,
          ]
        : [
            `This notice explains how ${a.name} handles the personal data of ${p.people}.`,
            `Your organisation is the controller of the data it puts into ${a.name}; Dyzack is the processor, acting only on your instructions under the data processing agreement included with every subscription. If you are an employee, caller, tenant or contractor of one of our customers, their privacy notice also applies — and they are your first point of contact.`,
          ],
    },
    { heading: `What ${a.name} processes`, body: p.data },
    { heading: 'Sensitive information', body: p.sensitive },
    {
      heading: 'How it is used',
      body: [
        `Data in ${a.name} is used ${p.purpose}. It is never sold, never used for advertising and never used to build profiles for marketing.`,
        ...(p.ai
          ? [`AI-assisted features (Marvin) read the content you give ${a.name} in order to deliver those features to you, within your account. Outputs are suggestions and drafts for you to review — you stay in control of decisions.`]
          : []),
      ],
    },
    {
      heading: 'Where it is stored and how it is protected',
      body: [
        `${a.name} is hosted on Amazon Web Services in the UK (London region). Data is encrypted in transit and at rest, and access inside Dyzack is limited to the few people who need it to run and support the service — and it is logged.`,
        `The ${a.name} Security & Privacy page explains these protections in detail.`,
      ],
    },
    {
      heading: 'How long it is kept',
      body: [
        p.consumer
          ? `Your records are kept for as long as your plan is active, or until you delete them. You can export everything at any time.`
          : `Your organisation decides how long records are kept, in line with its own legal obligations. You can export everything at any time, in standard formats.`,
        'When data is deleted it is removed from the live service, and from backups as they cycle. When a subscription ends, data is deleted after the export period set out in the subscription agreement.',
      ],
    },
    {
      heading: 'Your rights',
      body: [
        'Under UK data protection law you have the right to access, correct, delete or restrict use of your personal data, to object to its use, and to receive it in a portable format. You can also complain to the Information Commissioner’s Office (ICO).',
        p.consumer
          ? `To exercise any of these rights, email ${CONTACT}.`
          : `If your data is held by one of our customers, contact them first — we will help them respond. You can also email ${CONTACT}.`,
      ],
    },
    {
      heading: 'Changes',
      body: [`If this notice changes, the updated version will be posted here with a new "last updated" date. Material changes will be communicated to ${a.name} customers in advance.`],
    },
  ]
}

function terms(a: DxApp, p: ProductLegal): LegalSection[] {
  return [
    {
      heading: 'These terms',
      body: [
        `These terms describe how ${a.name} is provided and used. They sit alongside the Dyzack website Terms of Use and your subscription agreement. Where they differ, your subscription agreement prevails.`,
      ],
    },
    {
      heading: `What ${a.name} provides`,
      body: [
        `${a.name} — ${a.domain}`,
        `Features include: ${a.keyFeatures.slice(0, 8).join(' · ')} — and more, as described on the ${a.name} product page and in your plan. Features vary by plan and may evolve as the product improves.`,
      ],
    },
    { heading: 'How it is measured and billed', body: [a.unitDef, `Prices are shown on the ${a.name} product page. ${a.trial ? `Trial: ${a.trial}.` : ''}`.trim()] },
    { heading: 'Your responsibilities', body: p.responsibilities },
    {
      heading: 'Acceptable use',
      body: [
        `You must not use ${a.name} to break the law, to store or share content you have no right to, to harass or harm anyone, or to attempt unauthorised access to the service or to other customers’ data. You are responsible for activity under your organisation’s accounts and for keeping sign-in details secure.`,
      ],
    },
    {
      heading: 'Availability and changes',
      body: [
        `We work hard to keep ${a.name} available, secure and accurate. Service levels, where they apply, are set out in your subscription agreement. To the extent permitted by law, we exclude liability for indirect loss; nothing in these terms excludes liability that cannot be excluded by law.`,
      ],
    },
    {
      heading: 'Ending your subscription',
      body: [
        `You can cancel in line with your plan. Your data is yours: export everything before you leave, in standard formats — there is no lock-in.`,
      ],
    },
    {
      heading: 'Governing law and contact',
      body: [
        'These terms are governed by the laws of England and Wales, and the courts of England and Wales have exclusive jurisdiction.',
        `Questions about these terms: ${CONTACT}.`,
      ],
    },
  ]
}

function security(a: DxApp, p: ProductLegal): LegalSection[] {
  return [
    {
      heading: 'Where your data lives',
      body: [
        `${a.name} is hosted on Amazon Web Services (AWS) in the UK — the London region. Your data stays in the UK by default.`,
        'AWS data centres are certified to international standards including ISO 27001 and SOC 2 — physical security, power and network resilience we inherit rather than reinvent.',
      ],
    },
    {
      heading: 'Encryption',
      body: [
        `Everything between your device and ${a.name} travels over TLS. What you store is encrypted at rest, and backups are encrypted like everything else.`,
      ],
    },
    { heading: `Safeguards built into ${a.name}`, body: p.safeguards },
    {
      heading: 'Who can access it',
      body: [
        p.consumer
          ? 'You decide who sees what. Family members and advisers see only what you share with them, and every access is logged.'
          : 'Inside your organisation, you decide who sees what. Access is role-based, and on higher tiers single sign-on and audit logs record who did what, and when.',
        'Inside Dyzack, access to customer data is limited to the small number of people who need it to run and support the service, and it is logged.',
      ],
    },
    {
      heading: 'Reliability and incidents',
      body: [
        'Data is backed up regularly, and AWS infrastructure is built across multiple independent facilities so a single failure does not take the service down.',
        'If a security incident affects your data, we will tell you promptly and honestly — what happened, what it affects and what we are doing about it.',
      ],
    },
    {
      heading: 'Compliance',
      body: [
        p.consumer
          ? 'We process personal data in line with UK GDPR.'
          : `We process personal data in line with UK GDPR, and every ${a.name} subscription includes a data processing agreement as standard.`,
        'We are working towards Cyber Essentials certification. We will update this page as certifications are achieved — and we will never claim one we do not hold.',
      ],
    },
    {
      heading: 'Reporting a concern',
      body: [`If you have a security question about ${a.name}, or think you have found a vulnerability, email ${CONTACT}. We take every report seriously and respond promptly.`],
    },
  ]
}

const TITLES: Record<LegalDoc, string> = { privacy: 'Privacy Notice', terms: 'Terms of Use', security: 'Security & Privacy' }

export function productLegal(id: string, doc: string) {
  const hit = by(id)
  if (!hit || !LEGAL_DOCS.includes(doc as LegalDoc)) return null
  const [a, p] = hit
  const d = doc as LegalDoc
  const intro = {
    privacy: `How ${a.name} handles personal data — what it processes, why, where it is kept and the rights people have over it.`,
    terms: `The terms that apply to ${a.name}: what it provides, how it is measured, and the responsibilities that come with using it.`,
    security: `How ${a.name} protects your data — where it lives, how it is encrypted, who can access it and the safeguards built into the product.`,
  }[d]
  const sections = { privacy, terms, security }[d](a, p)
  return { app: a, doc: d, label: TITLES[d], title: `${a.name} ${TITLES[d]}`, eyebrow: d === 'security' ? 'Security' : 'Legal', intro, sections }
}
