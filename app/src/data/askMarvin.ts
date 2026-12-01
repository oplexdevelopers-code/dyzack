export interface AskPair {
  q: string
  a: string
}

export const askMarvin: Record<string, AskPair[]> = {
  dxlink: [
    {
      q: 'What did I miss in the Product Team channel?',
      a: 'Sarah shared the launch deck, Ethan approved the roadmap, and a video call is booked for 3 PM. I’ve drafted a reply to Sarah — want to review it?',
    },
    {
      q: 'When’s my next meeting?',
      a: 'Design review at 11:30 with the engineering team. The agenda is attached — shall I send it ahead to the group?',
    },
  ],
  dxhr: [
    {
      q: 'Who has training expiring?',
      a: 'Three people: Ava Martinez (safeguarding refresher, 12 days), James Carter (manual handling, 19 days) and Priya Shah (food hygiene, 26 days). I’ve booked Ava onto Thursday’s session — shall I schedule the other two?',
    },
    {
      q: 'Who is off sick today?',
      a: 'Two people: Tom Ellis (day 2, self-certified) and Maria Gonzalez (day 6 — her fit note is due Friday). Both shifts are covered, and I’ve adjusted the rota.',
    },
    {
      q: 'Which contracts need updating?',
      a: 'Four. Three are on pre-2025 terms missing the new flexible-working clause, and one probation clause expires next week. I’ve drafted the updated versions for your review.',
    },
    {
      q: 'Who still needs supervision?',
      a: 'Five staff are past their 8-week cycle — all on nights. The supervision records template is ready in DxDocs; want me to book the sessions around next week’s rota?',
    },
    {
      q: 'Show me missing employee documents.',
      a: 'Seven gaps across 184 records: three missing right-to-work evidence, two unsigned contracts and two expired DBS certificates. I’ve sent secure upload links to each employee.',
    },
  ],
  dxtime: [
    {
      q: 'Who’s on shift right now?',
      a: '9 people across two sites. Everyone clocked in on time except Riley Johnson — running 10 minutes late, and he’s already been notified.',
    },
    {
      q: 'What’s the wage bill this week?',
      a: '£4,280 across 132 scheduled hours — 6% under budget. Overtime is flat versus last week.',
    },
  ],
  dxfinance: [
    {
      q: 'What’s outstanding right now?',
      a: '£7,650 across two overdue invoices — Pioneer LLC (14 days) and Summit Co. (3 days). I’ve drafted polite chase emails for both.',
    },
    {
      q: 'Where is Jess Ltd’s invoice?',
      a: 'INV-1012 for £4,250 was sent on 6 May and has been viewed twice. It falls due Tuesday — nothing overdue yet.',
    },
  ],
  dxdocs: [
    {
      q: 'Which policies are due for review this month?',
      a: 'Three: Medication Policy (a legislation change was detected — I recommend updating sections 4.2 and 7.1), Safeguarding Policy (due in 14 days) and your Cyber Insurance Policy. I’ve prepared review drafts for all three.',
    },
    {
      q: 'Show me policies staff haven’t acknowledged.',
      a: 'Two. The Health & Safety Policy has 5 staff outstanding and the new Data Protection Policy has 3. Shall I remind them — and escalate to their line managers if they’re still unread by Friday?',
    },
    {
      q: 'Does our safeguarding policy cover allegations against staff?',
      a: 'Yes — section 6.3 covers allegations against employees and volunteers, including referral timescales and who must be notified. Want me to create a shorter staff version of the full policy?',
    },
    {
      q: 'What does the new safeguarding policy actually mean for me?',
      a: 'Three things you need to do: report any concern the same day, record it on the safeguarding form, and never investigate it yourself. Your named contacts are on page 2 — and there’s a two-question knowledge check when you’re ready.',
    },
  ],
  dxprop: [
    {
      q: 'Any open maintenance issues?',
      a: 'Three. Two are scheduled; the leaky tap in Flat 4 was reported 40 minutes ago — DxVoice took the call and I’ve booked the plumber for 9 AM.',
    },
    {
      q: 'How’s rent collection looking?',
      a: '95% collected — £14,250 of £15,000. One tenant is £750 behind; a reminder went out on Tuesday.',
    },
  ],
  dxkey: [
    {
      q: 'When does my passport expire?',
      a: '24 May 2030 — you’re fine. But your car insurance renews in 12 days, and I’ve found three cheaper quotes. Want to compare?',
    },
    {
      q: 'What needs my attention today?',
      a: 'Two things: the updated tenancy agreement is waiting for your signature, and your MOT is due within 3 weeks — shall I book it?',
    },
  ],
  dxvoice: [
    {
      q: 'What did I miss while I was in meetings?',
      a: 'Six calls. Five were answered and summarised — one needs you personally: Mr Whitfield about the contract renewal. Callback booked for 2:30.',
    },
    {
      q: 'Did the tenant’s leak get sorted?',
      a: 'Yes — I took the call at 9:31, logged it, and booked the plumber for tomorrow at 9 AM. The tenant has been told.',
    },
  ],
}
