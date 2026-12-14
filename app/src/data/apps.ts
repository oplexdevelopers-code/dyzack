export type IconName =
  | 'flow' | 'pulse' | 'people' | 'trust'
  | 'hello' | 'space' | 'clarity' | 'safe'

export interface Tier {
  name: string
  price: string
  gbp?: string
  period: string
  tagline: string
  features: string[]
  featured?: boolean
  cta: string
  /** e.g. DxDocs: governed-document allowance shown under the price */
  allowance?: string
  overage?: string
}

export interface Feature {
  eyebrow: string
  title: string
  body: string
  dark?: boolean
}

export type Widget =
  | { type: 'line'; label: string; value: string; delta: string; points: number[]; stroke: string }
  | { type: 'bars'; label: string; value: string; delta: string; bars: number[]; color: string }
  | { type: 'ring'; label: string; value: string; delta: string; progress: number; color: string }
  | { type: 'stat'; label: string; value: string; delta: string; color: string }
  | { type: 'list'; label: string; value?: string; delta?: string; rows: { title: string; sub: string; right: string }[] }

export interface SupportQA {
  q: string
  steps: string[]
  goto: string
}

export interface DxApp {
  id: string
  name: string
  domain: string
  icon: IconName
  module: string
  colors: [string, string]
  heroLine: string
  heroSub: string
  impact: string
  /** One-line explanation shown with the product film. Films live in /public/films, keyed by `icon`. */
  filmCaption: string
  /** Tap-to-play customer voices — file stem under /public/films. */
  voices?: { slug: string; quote: string; name: string; role: string }[]
  quote: string
  quoteBy: string
  features: Feature[]
  outcomes: string[]
  keyFeatures: string[]
  /** Optional employee/document lifecycle strip shown before Features (DxDocs, DxHR). */
  lifecycle?: string[]
  pricingNote: string
  trial?: string
  launchOffer?: string
  launchTitle?: string
  /** Set false to hide the annual/monthly billing toggle and show plain monthly prices. */
  pricingAnnual?: boolean
  transition?: { title: string; body: string }
  unitDef: string
  pricingFoot?: string
  tiers: Tier[]
  ccTitle: string
  ccSub: string
  widgets: Widget[]
  moreAppsLine?: string
  support: SupportQA[]
  addOns?: AddOn[]
  /** DxKey: conversational ask/act blocks shown after Features. */
  askAct?: { askTitle: string; asks: string[]; actTitle: string; acts: string[] }
  /** DxKey: reassurance pillars shown before Pricing. */
  pillars?: { title: string; body: string }[]
}

export interface AddOn {
  name: string
  body: string
  price: string
}


export const apps: DxApp[] = [
  {
    id: 'dxlink',
    voices: [{ slug: 'flow-voice', quote: 'Everyone finally sees the same conversation — nothing lives on someone’s personal phone anymore.', name: 'Mark', role: 'operations lead, family firm' }],
    filmCaption: 'Every conversation, decision and announcement in one place — nothing buried, nobody out of the loop.',
    name: 'DxLink',
    domain: 'Communication Reimagined',
    icon: 'flow',
    module: 'Echo',
    colors: ['#0B83FF', '#06317F'],
    heroLine: 'Communication you can prove.',
    heroSub: 'Every message seen — and you know it.',
    impact: 'DxLink brings every conversation, call and file into one secure place. And when something cannot be missed, Echo broadcasts it with read receipts — so you can evidence that all 184 people read it, not just hope they did. And when someone leaves, their access — and their messages — leave with them.',
    quote: 'Culture is just communication, repeated.',
    quoteBy: 'The DxLink Thesis',
    features: [
      { eyebrow: 'Connection', title: 'Your whole organisation, in one room.', body: 'Encrypted messaging, team channels, private conversations, voice and video meetings — DxLink brings every conversation into one secure workspace, searchable forever.', dark: true },
      { eyebrow: 'Coordination', title: 'Talk becomes action.', body: 'Tasks, shared calendars, file sharing and team announcements live beside the conversation — so decisions turn into outcomes without ever leaving the thread.' },
      { eyebrow: 'Echo inside', title: 'When everyone must hear it.', body: 'The Echo module broadcasts what cannot be missed — with read receipts, a full organisation directory, and intelligent notification management that respects focus.' },
    ],
    outcomes: ['Echo announcements — know who has seen them', 'Keep every company conversation, even when staff leave', 'Chat, calls, meetings and video in one place', 'Turn conversations into tasks instantly', 'Emergency messages reach everyone fast', 'Your communication history stays with the business'],
    keyFeatures: ['Encrypted messaging', 'Team channels', 'Private conversations', 'Voice & video meetings', 'Conference calls', 'Task management', 'Shared calendars', 'File sharing', 'Team announcements', 'Read receipts', 'Organisation directory', 'Notification management', 'Mobile communication', 'Dedicated Command Centre'],
    pricingNote: 'per user / month, billed annually',
    unitDef: 'Per person on the platform, contractors included — channel guests always free. Your seats are yours: reassign them as your team changes.',
    pricingFoot: 'More than 250 seats? Talk to us about a rate built around you.',
    tiers: [
      { name: 'Essential', price: '4.50', gbp: '3.50', period: '/user/mo', tagline: 'Every conversation, one home.', cta: 'Start Essential', features: ['Encrypted messaging & channels', 'Voice & video meetings', 'Full message history', '10GB storage per user'] },
      { name: 'Pro', price: '9', gbp: '7', period: '/user/mo', tagline: 'Communication with memory.', cta: 'Go Pro', featured: true, features: ['Everything in Essential', 'Tasks, calendars & file sharing', 'Echo broadcasts + read receipts', 'Conference calls', '1TB storage per user'] },
      { name: 'Max', price: '16', gbp: '12.50', period: '/user/mo', tagline: 'Compliance-grade connection.', cta: 'Go Max', features: ['Everything in Pro', 'SSO & advanced permissions', 'Legal hold & retention', 'Compliance exports', '99.99% uptime SLA'] },
    ],
    support: [
      {
        q: 'Show me how to send a priority message.',
        steps: [
          'Open the conversation or channel you want to reach.',
          'Tap the + icon and choose Priority Message.',
          'Write your message — priority messages break through silent modes.',
          'Tap Send. Delivery and read receipts appear beneath the message.',
        ],
        goto: 'Messages → + → Priority',
      },
      {
        q: 'How do I create a channel?',
        steps: [
          'Tap + beside Channels in the sidebar.',
          'Name the channel and choose who can see it — everyone, or invited members only.',
          'Add a purpose so people know what belongs there.',
          'Create, then invite your team in one tap.',
        ],
        goto: 'Sidebar → Channels → +',
      },
      {
        q: 'How do I start a video call?',
        steps: [
          'Open any conversation or channel.',
          'Tap the camera icon in the top bar.',
          'Choose Start now, or Schedule to send invites automatically.',
          'Share your screen with one tap once the call begins.',
        ],
        goto: 'Conversation → Camera icon',
      },
    ],
    ccTitle: 'DxLink Command Centre',
    ccSub: 'Every voice in the company, in tune.',
    widgets: [
      { type: 'stat', label: 'People connected', value: '184', delta: '96% active today', color: '#3FA9F5' },
      { type: 'bars', label: 'Messages today', value: '3,214', delta: 'Response time 4m', color: '#64D2FF', bars: [40, 55, 70, 62, 85, 78, 92] },
      { type: 'ring', label: 'Echo reach', value: '100%', delta: 'All hands read', progress: 100, color: '#3FA9F5' },
      { type: 'list', label: 'Echo · broadcasts', rows: [
        { title: 'Office move Friday', sub: 'Sent 09:00 · all staff', right: '184/184' },
        { title: 'Policy update', sub: 'Sent to all staff', right: '184/184' },
        { title: 'Welcome new joiners', sub: 'Scheduled · Monday', right: 'Queued' },
      ] },
    ],
  },
  {
    id: 'dxhr',
    voices: [{ slug: 'people-voice', quote: 'Reviews, sickness, training — I can see all of it in one place now instead of chasing paper.', name: 'Amara', role: 'practice manager' }],
    filmCaption: 'From job offer to leaving day, every record, check and review runs itself — and evidences itself.',
    name: 'DxHR',
    domain: 'People. Performance. Possibility.',
    icon: 'people',
    module: 'Pulse',
    colors: ['#9040FF', '#3D118F'],
    heroLine: 'Your people, managed — and inspection-ready.',
    heroSub: 'Right to work to leaving, nothing slips.',
    impact: 'DxHR runs the whole employment journey — records, contracts, right to work, training, supervision, leave, sickness and performance — in one calm place. DBS and training expiries are tracked before they lapse, supervision records evidence themselves in DxDocs ready for inspection, and when someone leaves, their access leaves with them. Ask Marvin anything about your people and it’s answered in seconds.',
    quote: 'Your people, simply managed.',
    quoteBy: 'Simple HR — with Marvin helping you stay on top of it',
    lifecycle: ['Join', 'Manage', 'Support', 'Leave'],
    features: [
      { eyebrow: 'Joining', title: 'Day one, done properly.', body: 'Offer letters, contracts, right-to-work checks, references and required documents — sent, signed and filed before your new starter walks in. Onboarding without the paperwork chasing.', dark: true },
      { eyebrow: 'Managing', title: 'Every record, every absence, accounted for.', body: 'Employee records, leave, sickness, documents and reminders in one calm place — with timesheets and attendance flowing in from DxTime automatically. Ask Marvin instead of digging.' },
      { eyebrow: 'Supporting', title: 'People who are looked after, stay.', body: 'Supervision, training, competency, performance, wellbeing and development — DxHR knows who needs what and when, and schedules it around the rota. The completed records file themselves in DxDocs, ready for inspection.', dark: true },
      { eyebrow: 'Leaving', title: 'Exits that close every door.', body: 'Resignations, dismissals, exit checks and access removal handled in order — and a complete employment history kept for as long as you need it. When someone leaves, their access leaves with them.' },
    ],
    outcomes: ['From job offer to first day — onboarding handles itself', 'Right to work, DBS and training expiries — never missed', 'Leave and sickness tracked without chasing', 'Supervision and appraisals scheduled — records evidence themselves in DxDocs', 'Ask Marvin anything about your people — answered in seconds', 'When someone leaves, their access leaves with them'],
    keyFeatures: ['Employee records', 'Recruitment', 'Digital onboarding', 'Performance reviews', 'Appraisals', 'Supervision scheduling', 'Training management', 'Compliance tracking', 'Leave management', 'Absence monitoring', 'Disciplinary management', 'HR analytics', 'Works with Docs', 'Dedicated Command Centre'],
    pricingNote: 'per user / month, billed annually',
    unitDef: 'Per employee on the system — archived records always free.',
    tiers: [
      { name: 'Essential', price: '8', gbp: '6.50', period: '/user/mo', tagline: 'The people basics, beautifully done.', cta: 'Start Essential', features: ['Employee records & documents', 'Recruitment & onboarding', 'Leave & absence management', 'Compliance tracking'] },
      { name: 'Pro', price: '14', gbp: '11', period: '/user/mo', tagline: 'A company that listens.', cta: 'Go Pro', featured: true, features: ['Everything in Essential', 'Performance reviews & appraisals', 'DxTime engagement engine', 'Training management', 'HR analytics'] },
      { name: 'Max', price: '20', gbp: '16', period: '/user/mo', tagline: 'Workforce intelligence.', cta: 'Go Max', features: ['Everything in Pro', 'Supervision scheduling & disciplinary suite', 'Advanced analytics & benchmarks', 'Compliance training', 'Dedicated HR specialist'] },
    ],
    support: [
      {
        q: 'How do I create a rota?',
        steps: [
          'Open DxHR → Rota and tap New Rota.',
          'Pick the week and the team — DxHR pre-fills contracted hours.',
          'Drag shifts onto the grid. Clashes and overtime flag automatically.',
          'Publish — every employee is notified on their phone instantly.',
        ],
        goto: 'DxHR → Rota → New Rota',
      },
      {
        q: 'How do I approve annual leave?',
        steps: [
          'Open Requests — pending leave appears at the top of your inbox.',
          'Tap a request to see the team calendar and any cover conflicts.',
          'Approve or decline with a note. The employee is notified immediately.',
          'The rota and holiday allowance update themselves.',
        ],
        goto: 'Requests → Leave',
      },
      {
        q: 'How do I add an employee?',
        steps: [
          'Go to DxHR → Directory and tap Add Employee.',
          'Enter their details — or send them a secure self-onboarding link.',
          'Assign their role, manager and working pattern.',
          'DxHR issues their documents for e-signature automatically.',
        ],
        goto: 'DxHR → Directory → Add',
      },
    ],
    moreAppsLine: 'DxHR knows who your people are. DxDocs proves what they’ve done — they talk.',
    ccTitle: 'DxHR Command Centre',
    ccSub: 'Every person, every stage, one heartbeat.',
    widgets: [
      { type: 'ring', label: 'Time score', value: '8.2', delta: '+0.4 this quarter', progress: 82, color: '#C084FC' },
      { type: 'stat', label: 'People', value: '184', delta: '12 in onboarding', color: '#BF5AF2' },
      { type: 'bars', label: 'Hiring pipeline', value: '36', delta: 'Candidates active', color: '#C084FC', bars: [20, 35, 28, 45, 38, 52, 36] },
      { type: 'list', label: 'This week in people', rows: [
        { title: 'Offer out: Senior Engineer', sub: 'Sent Tuesday · pending', right: 'Day 2' },
        { title: 'Appraisal cycle', sub: '142 completed so far', right: '77%' },
        { title: '3 anniversaries', sub: 'Celebrate Friday', right: 'Ready' },
      ] },
    ],
  },
  {
    id: 'dxtime',
    voices: [{ slug: 'pulse-voice', quote: 'Clocking in from the job, rotas on my phone — I always know where I’m meant to be.', name: 'Dan', role: 'shift supervisor' }],
    filmCaption: 'Rotas, clock-ins and cover gaps — planned, tracked and closed without a single chase.',
    name: 'DxTime',
    domain: 'Every Shift. Every Minute. Connected.',
    icon: 'pulse',
    module: 'Flow',
    colors: ['#0A96FF', '#053A8F'],
    heroLine: 'Attendance you can prove — to the minute.',
    heroSub: 'GPS clock-ins. Rotas that build themselves.',
    impact: 'DxTime turns four hours of rota admin into about twenty minutes — building shifts around contracted hours and leave, then proving attendance with GPS clock-ins. Payroll can close the same day the month ends, and a built-in emergency button keeps lone workers safe. No spreadsheet, no chasing, no disputes.',
    quote: 'You cannot manage what you refuse to measure.',
    quoteBy: 'The DxTime Law',
    features: [
      { eyebrow: 'Attendance', title: 'Clock in. Anywhere. Proven.', body: 'Digital clock in/out with GPS verification and live workforce tracking — DxTime makes attendance effortless for the team and unarguable for payroll.', dark: true },
      { eyebrow: 'DxLink inside', title: 'Rotas that build themselves.', body: 'The DxLink module combines intelligent scheduling, smart rota management and leave planning — building next week’s rota before you’ve finished this one.' },
      { eyebrow: 'Safety', title: 'Your people, watched over.', body: 'An emergency assistance button, incident reporting and team messaging mean every worker in the field is connected, protected and never truly alone.', dark: true },
    ],
    outcomes: ['Rotas built in minutes', 'Clock-in & out with GPS verification', 'Forgotten to clock in? DxTime reminds you', 'Leave requests submitted, approved & tracked', 'Team messaging and shift notifications built in', 'Payroll-ready hours automatically'],
    keyFeatures: ['Digital clock in/out', 'GPS verification', 'Live workforce tracking', 'Smart rota management', 'Leave requests', 'Annual leave planning', 'Sick leave management', 'Team messaging', 'Shift notifications', 'Emergency assistance button', 'Incident reporting', 'Budget monitoring', 'Shift approvals', 'Timesheets', 'Mobile workforce app', 'Dedicated Command Centre'],
    pricingNote: 'per user / month, billed annually',
    unitDef: 'Per person with an account — a manager who also clocks in needs only one seat. Temporary and seasonal staff? Assign a seat, reclaim it when they finish.',
    tiers: [
      { name: 'Essential', price: '4.50', gbp: '3.50', period: '/user/mo', tagline: 'Attendance, settled.', cta: 'Start Essential', features: ['Digital clock in/out + GPS', 'Timesheets & approvals', 'Leave requests & planning', 'Mobile workforce app'] },
      { name: 'Pro', price: '7.50', gbp: '6', period: '/user/mo', tagline: 'Rotas that build themselves.', cta: 'Go Pro', featured: true, features: ['Everything in Essential', 'DxLink smart rota management', 'Live workforce tracking', 'Incident reporting', 'Budget monitoring'] },
      { name: 'Max', price: '12', gbp: '9.50', period: '/user/mo', tagline: 'Total workforce command.', cta: 'Go Max', features: ['Everything in Pro', 'Emergency assistance button', 'Multi-site hierarchies', 'Advanced labour analytics', '24/7 priority support'] },
    ],
    support: [
      {
        q: 'How do I approve a timesheet?',
        steps: [
          'Open Approvals — this week\'s timesheets are waiting at the top.',
          'Tap one to review hours, breaks and overtime against the rota.',
          'Approve individually, or approve the whole team in one tap.',
          'Approved hours flow straight into your payroll export.',
        ],
        goto: 'Approvals → Timesheets',
      },
      {
        q: 'How do I fix a missed clock-in?',
        steps: [
          'Find the day in the employee\'s timeline and tap the gap.',
          'Choose Add missed clock-in and set the correct time.',
          'Add a note — the employee is asked to confirm it.',
          'Once confirmed, the timesheet updates automatically.',
        ],
        goto: 'Timeline → Add missed clock-in',
      },
      {
        q: 'How do I export hours to payroll?',
        steps: [
          'Go to Reports → Payroll Export.',
          'Choose the pay period and review the totals per employee.',
          'Resolve anything flagged in amber — usually unconfirmed edits.',
          'Export to your payroll provider, or download a clean CSV.',
        ],
        goto: 'Reports → Payroll Export',
      },
    ],
    ccTitle: 'DxTime Command Centre',
    ccSub: 'Every shift, every hour, accounted for.',
    widgets: [
      { type: 'stat', label: 'On shift now', value: '62', delta: 'Of 71 scheduled', color: '#4FC3F7' },
      { type: 'line', label: 'Labour vs demand', value: '96%', delta: 'Coverage this week', stroke: '#4FC3F7', points: [70, 78, 74, 85, 82, 90, 88, 93, 91, 95, 94, 97, 96, 96, 97, 96] },
      { type: 'bars', label: 'Hours this week', value: '2,140', delta: 'Overtime 3.2%', color: '#64D2FF', bars: [55, 65, 60, 75, 70, 85, 80] },
      { type: 'list', label: 'DxLink · scheduling', rows: [
        { title: 'Next week drafted', sub: '118 shifts · auto-built', right: 'Review' },
        { title: '2 open shifts', sub: 'Weekend · offered to pool', right: 'Live' },
        { title: 'GPS check-ins', sub: 'Field team verified', right: '100%' },
      ] },
    ],
  },
  {
    id: 'dxfinance',
    voices: [{ slug: 'clarity-voice', quote: 'Month-end used to be a stack of paperwork. Now I ask Marvin and the numbers are just there.', name: 'Gary', role: 'heating engineer' }],
    filmCaption: 'Invoices, cash and forecasts that look ahead — you see the dip before it arrives.',
    name: 'DxFinance',
    domain: 'Finance. Reimagined.',
    icon: 'clarity',
    module: 'Ledger',
    colors: ['#17C964', '#075A38'],
    heroLine: 'Books that keep themselves.',
    heroSub: 'Every invoice chased. Every number reconciled.',
    impact: 'DxFinance does the work a bookkeeper would — reading your documents, chasing what’s owed, reconciling the bank and keeping VAT, payroll and cash flow current, automatically. So when your accountant asks for something, it’s already done — and you always know exactly where the business stands.',
    quote: 'Intelligent finance. Quietly handled.',
    quoteBy: 'The DxFinance Rule',
    features: [
      { eyebrow: 'Seamless', title: 'The books keep themselves.', body: 'Invoices captured, transactions categorised, bank accounts reconciled, payroll processed — automatically, every day, before anyone asks.', dark: true },
      { eyebrow: 'Oversight', title: 'When something changes, you’ll know.', body: 'A live view of the money, real-time reporting, departmental profitability, budgets, trends and automated alerts. Every financial movement is recorded, monitored and available whenever you need it — for directors, controllers and managers alike.' },
      { eyebrow: 'Ledger inside', title: 'Tomorrow, forecast today.', body: 'The Ledger module watches every transaction and projects your cash position weeks ahead — flagging the tight month while you can still do something about it. Less administration. Greater visibility. Smarter decisions.' },
    ],
    outcomes: ['Books that practically keep themselves', 'Invoices chased automatically', 'Know what you’re owed before you ask', 'Payroll without the monthly panic', 'See your cash position weeks ahead', 'Every pound accounted for'],
    keyFeatures: ['AI-assisted bookkeeping', 'Purchase ledger', 'Sales ledger', 'Bank reconciliation', 'Payroll', 'VAT management', 'Expense management', 'Credit control', 'Cash-flow management', 'Budgeting', 'Profit & loss', 'Balance sheet', 'Departmental P&L', 'Management accounts', 'Fixed assets', 'Year-end accounts preparation', 'Audit trail', 'Financial reporting', 'Executive Command Centre'],
    pricingNote: 'per user / month — payroll, VAT and year-end included. No transaction fees, no hidden costs',
    unitDef: 'Per person using the platform — customers, suppliers and companies unlimited, always.',
    tiers: [
      { name: 'Essential', price: '12', gbp: '9', period: '/user/mo', tagline: 'Perfect for startups and small businesses.', cta: 'Start Essential', features: ['AI-assisted bookkeeping', 'Purchase & sales ledger', 'Bank reconciliation', 'VAT management', 'Expense management', 'Profit & loss, balance sheet', 'Financial reporting', 'Secure cloud platform', 'Standard support'] },
      { name: 'Professional', price: '20', gbp: '16', period: '/user/mo', tagline: 'Greater financial insight for growing businesses.', cta: 'Go Professional', featured: true, features: ['Everything in Essential', 'Payroll', 'Departmental profit & loss', 'Budget management', 'Cash-flow forecasting', 'Credit control', 'Management accounts', 'Financial alerts & executive reporting', 'Priority support'] },
      { name: 'Enterprise', price: '34', gbp: '28', period: '/user/mo', tagline: 'A complete finance operating platform.', cta: 'Go Enterprise', features: ['Everything in Professional', 'Multi-company support', 'Group financial consolidation', 'Multi-site reporting', 'Executive Command Centre', 'Advanced AI financial insights', 'Workflow approvals & API integrations', 'Compliance reporting', 'Dedicated customer success manager'] },
    ],
    addOns: [
      { name: 'AI Document Capture', body: 'Automatically reads invoices, receipts and supplier documents.', price: '£25/mo' },
      { name: 'Advanced Payroll', body: 'Pensions, HMRC submissions, holiday calculations and absence management.', price: '£40/mo' },
      { name: 'AI Financial Forecasting', body: 'Predict cash flow, profitability and future financial performance.', price: '£50/mo' },
      { name: 'Multi-Currency Accounting', body: 'Manage international customers and suppliers with ease.', price: '£35/mo' },
      { name: 'Fixed Asset Management', body: 'Track assets, depreciation and disposals.', price: '£20/mo' },
      { name: 'Purchase Order Management', body: 'Manage purchasing from approval through to payment.', price: '£30/mo' },
      { name: 'Employee Expense Management', body: 'Digital expense claims with receipt scanning and approval workflows.', price: '£25/mo' },
      { name: 'Approval Workflows', body: 'Custom approval processes for invoices, expenses and purchasing.', price: '£20/mo' },
      { name: 'Executive Analytics', body: 'Advanced analytics for directors and senior leadership teams.', price: '£45/mo' },
      { name: 'Managed Payroll Service', body: 'Our finance specialists process payroll on your behalf.', price: '£95/mo' },
      { name: 'Bookkeeping Review Service', body: 'Monthly reconciliation and quality assurance by experienced finance professionals.', price: '£150/mo' },
      { name: 'Virtual Financial Controller', body: 'Strategic oversight, KPI reporting, budgeting and management accounts — without a full-time hire.', price: '£495/mo' },
      { name: 'Year-End Accounts Preparation', body: 'Professional preparation of annual accounts, ready for your accountant or auditor.', price: '£495/yr' },
    ],
    support: [
      {
        q: 'How do I create an invoice?',
        steps: [
          'Tap New Invoice from the home screen or the Sales screen.',
          'Choose the customer — saved details fill themselves in.',
          'Add line items, tax and payment terms.',
          'Send it — DxFinance tracks opens, and reminds automatically if it goes unpaid.',
        ],
        goto: 'Sales → New Invoice',
      },
      {
        q: 'How do I track an expense?',
        steps: [
          'Open Expenses and tap the camera icon.',
          'Photograph the receipt — amount, supplier and tax are read automatically.',
          'Assign it to a category or project.',
          'It posts to your books instantly and appears in reports.',
        ],
        goto: 'Expenses → Capture',
      },
      {
        q: 'How do I see my cash-flow forecast?',
        steps: [
          'Open the Ledger view from the home screen.',
          'Your projected balance appears week by week, based on invoices due and recurring costs.',
          'Tap any week to see exactly what moves the number.',
          'Set an alert and DxFinance warns you before a dip.',
        ],
        goto: 'Home → Ledger',
      },
    ],
    ccTitle: 'DxFinance Command Centre',
    ccSub: 'Every pound, every penny, accounted for.',
    widgets: [
      { type: 'stat', label: 'Cash position', value: '$84,210', delta: '+12% this month', color: '#34D399' },
      { type: 'line', label: 'Revenue', value: '$31,480', delta: 'This month · +9%', stroke: '#34D399', points: [22, 25, 24, 28, 27, 31, 30, 34, 33, 36, 38, 37, 40, 42, 44, 46] },
      { type: 'ring', label: 'Invoices paid', value: '91%', delta: 'Within terms', progress: 91, color: '#6EE7B7' },
      { type: 'list', label: 'Ledger · watchlist', rows: [
        { title: 'Overdue invoice', sub: 'Acme Ltd · $4,200 · 12 days', right: 'Chased' },
        { title: 'Forecast dip', sub: 'Week of the 18th · payroll', right: 'Planned' },
        { title: 'New receipt', sub: 'Fuel · $86 · auto-categorised', right: 'Posted' },
      ] },
    ],
  },
  {
    id: 'dxdocs',
    voices: [{ slug: 'trust-voice', quote: 'When the inspector asked who’d read the new safeguarding policy, I showed her in seconds.', name: 'Priya', role: 'registered manager' }],
    filmCaption: 'Policies written for your organisation, kept current as the rules change, proven understood.',
    name: 'DxDocs',
    domain: 'Policies. Evidence. Always current.',
    icon: 'trust',
    module: 'Lens',
    colors: ['#10C2CE', '#07555C'],
    lifecycle: ['Create', 'Monitor', 'Update', 'Control', 'Complete', 'Evidence'],
    heroLine: 'Your policies. Your procedures.',
    heroSub: 'Your compliance. Kept current.',
    impact: 'DxDocs does more than store documents — it creates them, manages them and keeps them alive. Tell DxDocs what your organisation does, your industry and what you need: tailored policies and procedures in minutes, written specifically for your organisation rather than a generic template. Everything lives securely in your control panel, with review dates monitored and changes tracked — and DxDocs continuously monitors for relevant legislative and regulatory changes, identifies policies that may be affected and prepares them for controlled review and update.',
    quote: 'Don’t just send policies. Make sure they are understood.',
    quoteBy: 'The DxDocs Standard',
    features: [
      { eyebrow: 'Create', title: 'Tailored policies, procedures and forms — in minutes.', body: 'Tell DxDocs what your organisation does, your industry and what you need. Its intelligence creates policies, procedures, forms and compliance documents written specifically for your organisation — your branding, your terminology, your roles — never a generic template. You can edit anything.', dark: true },
      { eyebrow: 'Monitor', title: 'Review dates, expiry dates and required actions — watched.', body: 'Your documents live securely in your control panel, available whenever you need them. DxDocs monitors review dates, tracks changes and keeps watch on the legislation and regulation behind them — so nothing quietly goes out of date.' },
      { eyebrow: 'Update', title: 'When the rules change, you are ready.', body: 'DxDocs continuously monitors for relevant legislative and regulatory changes, identifies policies that may be affected and prepares them for controlled review and update — nothing changes without your approval.', dark: true },
      { eyebrow: 'Control', title: 'Version history, approvals, ownership, audit trails.', body: 'Every version locked and recorded. One-click approvals with clear ownership. A complete audit trail showing who changed what, when and why — governance you can show, not just claim.' },
      { eyebrow: 'Complete', title: 'Beyond policies: checks, audits and operational forms.', body: 'Intelligent online compliance forms, audits, checks and operational records for almost any service industry — completed online, retained within the system, tracked and reviewed. A live compliance record, not a folder full of static paperwork.', dark: true },
      { eyebrow: 'Evidence', title: 'Show what was done, when, by whom — and what followed.', body: 'Every completion, acknowledgement and action is evidenced as it happens. Staff receive policies, acknowledge them, and can ask Marvin “What does this mean for me?” — so you can evidence understanding, not just delivery.' },
    ],
    outcomes: ['Tell DxDocs about your organisation once', 'Tailored policies in minutes — never templates', 'Legislative changes identified for controlled review', 'Review and expiry dates monitored automatically', 'Version history, approvals and audit trails', 'Online checks, audits and operational records', 'A live compliance record — not static paperwork', 'Evidence of understanding — not just delivery'],
    keyFeatures: ['Marvin-assisted policy creation', 'Plain-English policy summaries', 'Understanding & knowledge checks', 'Legislation & regulation monitoring', 'Live compliance record', 'Central document repository', 'Digital policies & procedures', 'One-click approvals', 'Staff acknowledgement tracking', 'Online forms & inspections', 'Compliance monitoring', 'Electronic signatures', 'Audit trails', 'Version control', 'Automated reminders', 'Expiry tracking', 'Full reporting suite', 'Mobile access', 'Dedicated Command Centre'],
    pricingNote: 'per organisation / month + VAT',
    launchTitle: 'DxDocs — £149 per month.',
    launchOffer: 'Everything your organisation needs to create, maintain and evidence compliance. One location. Unlimited people. No hidden costs. Founding Customer offer: £99/month + VAT, fixed for your first 12 months — then the standard £149 rate. Or pay annually: £1,490 + VAT, two months free.',
    trial: '14-day free trial.',
    pricingAnnual: false,
    unitDef: 'Per organisation, not per person — unlimited employees on every plan. One registered location included; add locations as you grow.',
    pricingFoot: 'Transparent pricing, no quote-led selling — every price on this page is the price you pay. Core DxDocs is per organisation with unlimited people. Additional locations £35/month each.',
    tiers: [
      { name: 'Starter', price: '99', gbp: '79', period: '/month', tagline: 'Core policies for very small providers.', cta: 'Start Starter', allowance: 'Unlimited employees · one location', overage: 'Upgrade to Professional at any time.', features: ['Policies, procedures and forms', 'Version control & approval workflows', 'Evidence and audit-readiness dashboard', 'Staff acknowledgements', 'Mobile access'] },
      { name: 'Professional', price: '189', gbp: '149', period: '/month', tagline: 'Everything your organisation needs to create, maintain and evidence compliance.', cta: 'Start Professional', featured: true, allowance: 'Unlimited employees · one registered location', overage: '£1,490/year + VAT — two months free', features: ['Policies, procedures and forms', 'Marvin AI assistance', 'Regulatory monitoring and update alerts', 'Version control and approval workflows', 'Evidence and audit-readiness dashboard', 'Unlimited employees', 'One registered location', 'Responsive onboarding and support'] },
      { name: 'Group', price: '375', gbp: '299', period: '/month', tagline: 'Multi-location providers.', cta: 'Talk to us', allowance: 'From £299/month · £35/month per additional location', overage: 'Expansion without per-user charges', features: ['Everything in Professional', 'Multiple registered locations', 'Group-wide oversight and reporting', 'Consistent policies across every site', 'Dedicated onboarding for each location'] },
    ],
    addOns: [
      { name: 'Observational Training', body: 'Structured observation forms completed on any device — filed under the right category, scored, tracked and evidenced. The daily proof your policies are followed.', price: '£4/user/mo' },
      { name: 'Supervision & Appraisal Records', body: 'The forms, the completions, the evidence. Scheduled in DxHR, completed on any device, filed under the right category with outcomes recorded and actions chased — a complete development record for every member of staff.', price: '£3/user/mo' },
      { name: 'Audits & Inspections', body: 'Compliance audits, spot checks and mock inspections with findings, actions and re-inspection tracking — inspector-ready evidence built automatically.', price: '£29/mo' },
      { name: 'Compliance Reporting Pack', body: 'Live governance reporting and scheduled board or inspector reports — acknowledgements, completions and actions in one export.', price: '£19/mo' },
    ],
    support: [
      {
        q: 'How do I share a document securely?',
        steps: [
          'Open the document and tap Share.',
          'Choose Secure Link — set view, comment or edit permissions.',
          'Add an expiry or passcode for sensitive files.',
          'See exactly who opened it, and when, in the activity feed.',
        ],
        goto: 'Document → Share → Secure Link',
      },
      {
        q: 'How do I request a signature?',
        steps: [
          'Open the document and choose Request Signature.',
          'Place signature, date and initial fields where you need them.',
          'Add signers in order — reminders go out automatically.',
          'You are notified the moment the final signature lands.',
        ],
        goto: 'Document → Request Signature',
      },
      {
        q: 'How do I restore a previous version?',
        steps: [
          'Open the document and tap the clock icon for Version History.',
          'Scroll the timeline — every version is previewed instantly.',
          'Compare any two versions side by side.',
          'Restore with one tap. Nothing is ever lost.',
        ],
        goto: 'Document → Version History',
      },
    ],
    ccTitle: 'DxDocs Command Centre',
    ccSub: 'Every document, every signature, sealed.',
    widgets: [
      { type: 'stat', label: 'Documents sealed', value: '8,412', delta: 'All audit-ready', color: '#198A99' },
      { type: 'ring', label: 'Acknowledged', value: '98%', delta: 'Staff policy sign-off', progress: 98, color: '#198A99' },
      { type: 'bars', label: 'Signed this week', value: '142', delta: '+31% vs last', color: '#198A99', bars: [18, 26, 22, 34, 30, 42, 38] },
      { type: 'list', label: 'Lens · watchlist', rows: [
        { title: 'Lease renewal clause', sub: 'Building B · expires in 40d', right: 'Flag' },
        { title: 'Compliance inspection', sub: 'Forms submitted · 24', right: 'Done' },
        { title: '12 policies attested', sub: 'This week · all staff', right: '100%' },
      ] },
    ],
  },
  {
    id: 'dxprop',
    voices: [{ slug: 'space-voice', quote: 'Tenancies, repairs, certificates — I run the whole portfolio from my phone.', name: 'Arthur', role: 'landlord, 30+ years' }],
    filmCaption: 'Every building, repair and certificate watched — sorted before tenants even notice.',
    name: 'DxProp',
    domain: 'Property & Maintenance. Mastered.',
    icon: 'space',
    module: 'Halo',
    colors: ['#3D6BFF', '#12308F'],
    heroLine: 'Every property, every repair,',
    heroSub: 'every certificate — one platform.',
    impact: 'Tenants report, Halo assigns, contractors deliver, you approve. Every certificate renewed before it lapses, every repair photographed and budget-checked — so your portfolio runs itself.',
    quote: 'The best-run buildings are the ones you never have to think about.',
    quoteBy: 'The DxProp Creed',
    features: [
      { eyebrow: 'Portfolio', title: 'Ten properties or ten thousand.', body: 'Property portfolio management, tenancy management and asset registers in one intelligent view — every lease, every rent payment, every unit, reconciled continuously and ready for any question.', dark: true },
      { eyebrow: 'Maintenance', title: 'From report to resolution, without the paperwork.', body: 'Tenants report issues with photos and voice notes; jobs are assigned, approved and tracked to completion — with a full audit history and budgets signed off before money is spent, not after.' },
      { eyebrow: 'Halo inside', title: 'Assets that call for help first.', body: 'The Halo module keeps ambient watch over every building — compliance certificates, planned maintenance and live inspections — raising its hand long before anything lapses or fails.', dark: true },
    ],
    outcomes: ['Every property, one clear view', 'Rent tracked and arrears flagged', 'Repairs reported and contractors managed', 'All compliance records in one place', 'Certificates, inspections and renewals tracked', 'Nothing important expires unnoticed'],
    keyFeatures: ['Property portfolio management', 'Tenancy & lease management', 'Rent monitoring', 'Work orders & job scheduling', 'Photo & video evidence', 'Contractor management', 'Tenant requests', 'Planned & reactive maintenance', 'Compliance certificates', 'Mobile inspections', 'Budget monitoring & approvals', 'Asset maintenance history', 'Live status tracking', 'Financial reporting', 'Management reporting', 'Dedicated Command Centre'],
    pricingNote: 'per portfolio / month — flat and honest. No per-transaction fees, no per-door fees',
    unitDef: 'Per portfolio, measured by units — unlimited logins, and tenants always report free.',
    tiers: [
      { name: 'Essential', price: '49', gbp: '39', period: '/mo', tagline: 'Up to 20 units, fully run.', cta: 'Start Essential', features: ['Up to 20 units', 'Tenancy & lease management', 'Rent monitoring', 'Work orders with photo evidence', 'Property documentation'] },
      { name: 'Pro', price: '129', gbp: '99', period: '/mo', tagline: 'Up to 100 units, in command.', cta: 'Go Pro', featured: true, features: ['Everything in Essential', 'Up to 100 units', 'Halo asset watch & planned maintenance', 'Contractor management', 'Compliance certificates & inspections', 'Financial reporting'] },
      { name: 'Max', price: '249', gbp: '199', period: '/mo', tagline: 'Unlimited portfolio command.', cta: 'Go Max', features: ['Everything in Pro', 'Unlimited units & entities', 'Budget monitoring & approvals', 'Portfolio analytics & benchmarking', 'Open API access', 'Dedicated portfolio manager'] },
    ],
    support: [
      {
        q: 'How do I add a property?',
        steps: [
          'Go to Portfolio and tap Add Property.',
          'Enter the address — DxProp pulls in property data automatically.',
          'Add units, photos and key documents like certificates.',
          'Set the rent and availability, and it is ready to let.',
        ],
        goto: 'Portfolio → Add Property',
      },
      {
        q: 'How do I handle a maintenance request?',
        steps: [
          'Tenants tap Report Issue and add photos from their phone.',
          'DxProp ranks nearby, qualified contractors and suggests the assignment.',
          'Approve the budget before any money is committed.',
          'Track it to completion — tenants see progress in real time.',
        ],
        goto: 'DxProp → Report Issue',
      },
      {
        q: 'How do I chase a late rent payment?',
        steps: [
          'Open Ledger — overdue rent is flagged in red.',
          'Tap the payment to see the tenant’s full history.',
          'Send a polite automated reminder in one tap.',
          'If it stays unpaid, escalate to a formal notice from the same screen.',
        ],
        goto: 'Ledger → Overdue',
      },
    ],
    ccTitle: 'DxProp Command Centre',
    ccSub: 'Every unit, every job, every certificate — under control.',
    widgets: [
      { type: 'stat', label: 'Units managed', value: '86', delta: '97% occupied', color: '#38BDF8' },
      { type: 'line', label: 'Rent collected', value: '$96.4k', delta: 'This month · on time', stroke: '#38BDF8', points: [70, 74, 72, 78, 80, 84, 82, 88, 90, 92, 94, 95, 96, 97, 97, 98] },
      { type: 'ring', label: 'Compliance', value: 'A+', delta: 'All certificates valid', progress: 0.97, color: '#38BDF8' },
      { type: 'list', label: 'Halo · portfolio watch', rows: [
        { title: 'Tenant request', sub: 'Leak · Unit 12 · photo attached', right: 'Assigned' },
        { title: 'Lease renewals', sub: '5 expiring in 30 days', right: 'Drafted' },
        { title: 'Inspection due', sub: 'Lift B · in 6 days', right: 'Set' },
      ] },
    ],
  },
  {
    id: 'dxkey',
    voices: [{ slug: 'safe-voice', quote: 'Insurance, contracts, the lot — I ask Marvin and it’s just there. No more searching.', name: 'James', role: 'working parent' }],
    filmCaption: 'The administrator that reads, files, reminds and answers — your paperwork, handled.',
    name: 'DxKey',
  domain: 'AI Administration for Life & Business',
  icon: 'safe',
  module: 'Marvin',
  colors: ['#12A2B8', '#064752'],
  heroLine: 'It remembers, so you don’t have to.',
  heroSub: 'And it tells you before something expires.',
  impact: 'Forward anything to your own DxKey email — a policy, a passport, a renewal, a bill — and Marvin reads it, files it and connects it to what he already holds. He spots what’s missing, flags a duplicate or a contradiction, and warns you before anything runs out. All behind bank-grade encryption, where one leaked password opens nothing.',
  quote: 'Your life doesn’t just get stored. It gets understood.',
  quoteBy: 'The DxKey Principle',
  features: [
    { eyebrow: 'Give it anything', title: 'If you can forward an email, you can use it.', body: 'Forward anything to your own intake address, bulk-upload a whole folder, photograph a letter, or just say it in plain language. No folders, no tagging, no forms to fill in first — it identifies what it is and where it belongs.', dark: true },
    { eyebrow: 'It connects the dots', title: 'Everything, linked to what it belongs to.', body: 'Every new item is filed against the right person, policy, supplier, contract or account. Old versions are compared with new; missing information, duplicates, expiries and contradictions are flagged before they cost you.' },
    { eyebrow: 'Routine work disappears', title: 'Ten admin feeds become one short queue.', body: 'High-confidence, pre-authorised work completes itself — invoices coded and posted, bank feeds reconciled, reminders sent, forms pre-filled. Anything uncertain lands in one short exception queue, and only genuine decisions are brought to you.', dark: true },
    { eyebrow: 'You approve, it verifies', title: 'Nothing counts as done until the outcome is confirmed.', body: 'Payments, cancellations, contracts and employment decisions always wait for an authorised human. Actions are chased and closed only when the evidence says the real world caught up — never just because a message was sent.' },
    { eyebrow: 'Locked down', title: 'Locked down, not just stored away.', body: 'Passwords, contracts, certificates, wills and confidential records sit behind enterprise-grade encryption with multi-level permissions and a complete access log. You decide who sees what — and you can always see who touched what, and when. One leaked password opens nothing.', dark: true },
  ],
  outcomes: ['Your life and business records. One secure place.', 'Give it anything — Marvin organises it', 'Important dates and renewals automatically tracked', 'Notifications before something needs your attention', 'Ask Marvin about anything you’ve stored', 'Encrypted, private and always under your control'],
  keyFeatures: ['Your own AI intake email', 'Bulk upload, scan & photos', 'Understands people, dates & amounts', 'Relationship memory', 'Old-vs-new comparison', 'Renewal & expiry monitoring', 'Contradiction & duplicate alerts', 'Auto-reconciliation', 'Exception queue', 'Chasing engine', 'Authorised approvals', 'Tamper-evident audit trail', 'Encrypted document & credential storage', 'Multi-level permissions', 'Access logs — who saw what, when', 'Digital wills & estate records', 'Secure sharing', 'Pre-filled forms', 'Today — one place that needs you', 'Family & adviser sharing', 'Full export, no lock-in'],
  pricingNote: 'per month, billed annually',
  trial: '7 days free · no card required',
  launchOffer: 'Every plan starts with a 7-day free trial of the full product — no card required. Cancel anytime, export everything, no lock-in.',
  transition: { title: 'Just hand it over.', body: 'Bulk-upload old folders or connect your existing accounts, and the AI reads everything in the background — removing duplicates, flagging what’s expired or missing, and coming back with one plain-English summary and a short list of anything that needs you.' },
  askAct: {
    askTitle: 'Ask anything.',
    asks: [
      '“When does my passport expire?”',
      '“Find my daughter’s latest school report.”',
      '“What did my landlord agree about the repairs?”',
      '“Which insurance renewals are coming up?”',
      '“Compare this contract with the previous version.”',
      '“Which invoices are overdue?”',
      '“Show me everything relating to this property.”',
    ],
    actTitle: 'From ask to act.',
    acts: [
      '“Remind me before this expires.”',
      '“Compare these two documents.”',
      '“Draft a reply.”',
      '“Prepare this for my accountant.”',
      '“Show me what changed.”',
      '“Deal with this.”',
    ],
  },
  pillars: [
    { title: 'Secure by design.', body: 'Bank-grade encryption, multi-level permissions and a complete access log from the ground up. Marvin can understand and assist — you remain in control, and one leaked password opens nothing.' },
    { title: 'Answers you can verify.', body: 'Every important answer links back to the exact document, page and line it came from. Understand the answer. See the evidence.' },
    { title: 'It remembers when things change.', body: 'Contracts change, insurance renews, prices move. Newer information quietly supersedes the old — and anything that conflicts gets flagged, never buried.' },
    { title: 'Fast when you need it.', body: 'Ask in seconds. Upload thousands. Heavy work happens in the background while you get on with everything else.' },
  ],
  unitDef: 'Per household or person. Additional people, storage or higher limits are available anytime — you’re always notified before any overage is applied.',
  pricingFoot: 'Need more? Extra people, storage or document allowances can be added to any plan.',
  tiers: [
    { name: 'Personal', price: '9.99', gbp: '9.99', period: '/mo', tagline: 'For one person. 50 documents a month.', cta: 'Start free trial', features: ['Marvin, your intelligent assistant', 'Designated AI intake email', 'Upload, scan & photos', 'Smart alerts & reminders', 'Bank & bill monitoring', 'Encrypted storage & passwords', '24/7 AI assistant'] },
    { name: 'Family', price: '19.99', gbp: '19.99', period: '/mo', tagline: 'For your household. 250 documents a month.', cta: 'Start free trial', featured: true, features: ['Everything in Personal', 'Up to 5 people', 'Shared household records', 'Household bill monitoring', 'Shared tasks & action tracker', 'Secure sharing & permissions', 'Family insights & reports'] },
    { name: 'Family+', price: '29.99', gbp: '29.99', period: '/mo', tagline: 'For larger families. 500 documents a month.', cta: 'Start free trial', features: ['Everything in Family', 'Up to 8 people', 'Highest upload allowance', 'Advanced AI actions', 'Multiple property tracking', 'Digital wills & estate records', 'Priority support'] },
  ],
  ccTitle: 'Your administrator, at a glance.',
  ccSub: 'Completed overnight, quietly. The few things that genuinely need you — nothing else.',
  widgets: [
    { type: 'list', label: 'Completed overnight · quietly', rows: [
      { title: '14 invoices coded & posted', sub: 'Matched to POs · synced to Xero', right: 'Done' },
      { title: 'Bank feed reconciled', sub: '98% auto-matched', right: '2 queued' },
    ] },
    { type: 'list', label: 'Needs you', rows: [
      { title: 'Supplier payment — bank details changed', sub: '£1,180 paused until you approve', right: 'Urgent' },
      { title: 'Car insurance renewal', sub: '£165 more than last year — comparison drafted', right: 'Approve' },
    ] },
    { type: 'ring', label: 'Admin handled this week', value: '96%', delta: 'without touching you', progress: 0.96, color: '#0E82F0' },
    { type: 'list', label: 'Coming up', rows: [
      { title: 'New starter Monday', sub: 'Contract signed · payroll inputs ready', right: 'Mon' },
      { title: 'Acme Ltd paid £6,400', sub: 'Invoice closed and verified', right: 'FYI' },
    ] },
  ],
  moreAppsLine: 'Seven more. Same soul.',
  support: [
    {
      q: 'How do I give it something?',
      steps: [
        'Forward any email to your designated intake address — that’s the whole setup.',
        'Or drop a file in, or photograph a letter with your phone.',
        'It reads it, pulls out what matters, and files it next to the right person or policy.',
        'Renewal watching starts automatically — no folders, no tagging.',
      ],
      goto: 'Give → forward, drop or say it',
    },
    {
      q: 'How do I ask it something?',
      steps: [
        'Ask in plain words — “When does my MOT expire?”',
        'It answers in plain words, from what it already knows.',
        'Tap Why? to see the exact document and evidence behind the answer.',
        'If it isn’t sure, it asks you — it never guesses.',
      ],
      goto: 'Ask → type or speak → Why?',
    },
    {
      q: 'How do approvals work?',
      steps: [
        'Anything that spends money, cancels or commits waits in your exception queue.',
        'Tap it to see exactly what will happen before you say yes.',
        'Approve with one tap — routine, low-risk work completes itself under your rules.',
        'Nothing is marked done until the outcome is verified and evidenced.',
      ],
      goto: 'Today → Needs you → Approve',
    },
    {
      q: 'How do I control who sees what?',
      steps: [
        'Open any item or collection and choose Share & permissions.',
        'Set exactly who can view, edit or approve — per person or per role.',
        'Every view and change is recorded in your tamper-evident access log.',
        'Revoke access anytime — it takes effect immediately.',
      ],
      goto: 'Records → Share & permissions',
    },
  ],
},
  {
    id: 'dxvoice',
    voices: [{ slug: 'hello-voice', quote: 'It answers every call while I’m with customers. I haven’t lost a job to voicemail since.', name: 'Rosa', role: 'florist & owner' }],
    filmCaption: 'Every call answered on the first ring, understood, and turned into action — day and night.',
    name: 'DxVoice',
    domain: 'Always available. Always ready to answer.',
    icon: 'hello',
    module: 'Aria',
    colors: ['#5D47ED', '#1C1275'],
    heroLine: 'Every call answered. Every message captured.',
    heroSub: 'Every opportunity protected.',
    impact: 'DxVoice doesn’t just answer the phone. It listens, understands and responds with natural, human-like conversation — giving every caller a professional, helpful experience, 24 hours a day. It answers approved questions using your business information, takes and summarises messages, books appointments against the appropriate availability, captures complaints and concerns, and guides callers to the right information with reassurance when appropriate. And when human input is required, DxVoice identifies it — escalating the call or request to the right person.',
    quote: 'AI when it helps. A person when it matters.',
    quoteBy: 'The DxVoice Promise',
    features: [
      { eyebrow: 'Always on', title: 'Answers 24/7 — even when your team is busy, closed or unavailable.', body: 'Customers call before work, during lunch, in the evening and at weekends. DxVoice is there whenever the phone rings — 24 hours a day, 7 days a week, 365 days a year. Your business can close. Your phones don’t have to.', dark: true },
      { eyebrow: 'Natural conversations', title: 'Callers speak normally — no robotic menus.', body: 'No “press 1.” No endless menus. DxVoice listens, understands and responds with natural, human-like conversation — answering approved questions using your business information, and providing reassurance when appropriate, without pretending to be human.' },
      { eyebrow: 'From call to action', title: 'Every call becomes something useful.', body: 'Messages taken and clearly summarised. Appointments booked against the appropriate availability. Complaints and concerns received professionally — the relevant facts gathered and routed correctly. Every caller’s detail captured, with a usable record of what happened and what needs doing next.', dark: true },
      { eyebrow: 'Knows when to escalate', title: 'AI when it helps. A person when it matters.', body: 'DxVoice routes matters requiring human judgement, authority or urgent attention to the right person — gracefully, with the caller kept informed. You define the rules: what may be answered, what may be booked, and when a person steps in.' },
    ],
    outcomes: ['Answers 24/7 — even when your team is busy, closed or unavailable', 'Natural conversations — callers speak normally, no robotic menus', 'Understands enquiries — answers approved questions using your business information', 'Captures the detail — takes messages and produces clear call summaries', 'Books appointments — checks availability and captures booking information', 'Handles concerns — gathers the relevant facts and routes them correctly', 'Guides & reassures — without pretending to be human', 'Knows when to escalate — human judgement, authority or urgent attention', 'Keeps you informed — what happened and what needs doing next'],
    keyFeatures: ['24/7 call answering', 'Natural, human-like conversation', 'Answers approved questions', 'Captures caller details', 'Takes & summarises messages', 'Clear call summaries', 'Checks availability', 'Books appointments', 'Complaint & concern capture', 'Guides & reassures callers', 'Escalates when judgement is needed', 'Records every conversation', 'Custom greeting & rules', 'Human handover', 'Dedicated Command Centre'],
    pricingNote: 'per month, billed annually',
    trial: '14 days free · hear it on your own number',
    launchOffer: 'Every plan starts with a 14-day free trial on your own business number — hear exactly how your callers will be greeted before you pay a penny. Cancel anytime.',
    transition: { title: 'Live in days, not months.', body: 'Tell us how you want your callers greeted, what DxVoice may answer and book, and who it should hand over to — we configure it with you, test it on real calls together, and switch it on. Most businesses are live within a week.' },
    unitDef: 'Per business line, measured by call minutes. Every plan includes a dedicated number or call forwarding from your existing one — your callers never change a thing.',
    pricingFoot: 'High call volumes or multiple locations? Talk to us about a rate built around you.',
    tiers: [
      { name: 'Essential', price: '29', gbp: '25', period: '/line/mo', tagline: 'Every call answered, every message captured.', cta: 'Start free trial', features: ['24/7 call answering', 'Natural, real-sounding voice', 'Message taking & caller details', 'Email & SMS notifications', 'Custom greeting'] },
      { name: 'Pro', price: '59', gbp: '49', period: '/line/mo', tagline: 'Answers questions. Books appointments.', cta: 'Start free trial', featured: true, features: ['Everything in Essential', 'Answers your authorised questions', 'Availability checks & authorised bookings', 'Call transfers to your team', 'Call summaries & recordings'] },
      { name: 'Max', price: '119', gbp: '99', period: '/line/mo', tagline: 'Your full phone operation, handled.', cta: 'Start free trial', features: ['Everything in Pro', 'Multiple lines & departments', 'Advanced rules & escalation paths', 'CRM & calendar integrations', 'Priority support'] },
    ],
    ccTitle: 'Your phone line, at a glance.',
    ccSub: 'Every call answered, every enquiry captured — see it all, without ever picking up the phone.',
    widgets: [
      { type: 'list', label: 'Answered while you worked', rows: [
        { title: 'New enquiry — bathroom refit', sub: 'Details captured · callback scheduled', right: 'Lead' },
        { title: 'Appointment moved to Friday', sub: 'Checked availability · rebooked 10:15', right: 'Done' },
      ] },
      { type: 'ring', label: 'Calls answered this week', value: '100%', delta: 'zero missed', progress: 1, color: '#754EF7' },
      { type: 'list', label: 'Needs you', rows: [
        { title: 'Caller asked for you by name', sub: 'Said it was urgent · number captured', right: 'Call back' },
      ] },
      { type: 'list', label: 'Tonight, while you’re home', rows: [
        { title: 'After-hours calls covered', sub: 'Messages taken · sent to your morning summary', right: '24/7' },
      ] },
    ],
    support: [
      {
        q: 'How do callers reach DxVoice?',
        steps: [
          'Keep your existing number — we set up call forwarding together, or give you a dedicated line.',
          'Choose when it answers: always, after hours, or only when you can’t.',
          'Your greeting, your rules — DxVoice introduces your business exactly as you define it.',
          'Change anything anytime from your Command Centre.',
        ],
        goto: 'DxVoice → Setup → Number & greeting',
      },
      {
        q: 'What happens when a caller needs a real person?',
        steps: [
          'DxVoice recognises when a request sits outside the authority you gave it.',
          'It tells the caller a person will take over — no dead ends, no frustration.',
          'The caller is transferred live, or their details are captured with a callback promise.',
          'You see exactly why the handover happened in the call summary.',
        ],
        goto: 'DxVoice → Rules → Handover',
      },
      {
        q: 'How do I see what DxVoice has been doing?',
        steps: [
          'Open your Command Centre for a plain-English summary of every call.',
          'See who called, why, what was agreed and what happens next.',
          'Listen to recordings or read transcripts whenever you want the detail.',
          'New leads, bookings and callbacks are already queued for your team.',
        ],
        goto: 'DxVoice → Command Centre → Today',
      },
    ],
  },

]

export const bundle = {
  name: 'Dyzack Suite',
  line: 'Eight apps. One subscription. Zero seams.',
  priceNote: 'Per organisation, per month + VAT — every app, every person, one bill.',
  bands: [
    { people: 'Up to 10 people', gbp: '395', usd: '495' },
    { people: 'Up to 25 people', gbp: '795', usd: '995', featured: true },
    { people: 'Up to 50 people', gbp: '1,395', usd: '1,750' },
    { people: 'More than 50 people', label: 'Tailored — talk to us' },
  ],
  savings: 'Around 40% less than buying our own apps apart — and a fraction of assembling the old way: eight vendors, eight bills, around £75 per user before phones, accounting or property software even enter the picture.',
}

/** The three product families, as presented in navigation and the ecosystem connector. */
export const families = [
  { name: 'DxKey', desc: 'Your intelligent life administrator', href: '/apps/dxkey' },
  { name: 'The Eight Apps', desc: 'Eight specialist command centres', href: '/#apps' },
] as const
