import LegalPage from './LegalPage'

export default function TrustPage() {
  return (
    <LegalPage
      eyebrow="Security"
      title="Security & Privacy"
      updated="September 2026"
      intro="Your data. Protected, private, portable. This page explains — in plain English — where your information lives, how it is protected, and the promises we make about it. No fear language, no fine print."
      sections={[
        {
          heading: 'Where your data lives',
          body: [
            'Dyzack is hosted on Amazon Web Services (AWS) in the UK — the London region. Your data stays in the UK by default; it is not moved between countries to run the service.',
            'AWS operates some of the most audited infrastructure in the world. Its data centres are certified to international standards including ISO 27001 and SOC 2 — physical security, power, cooling and network resilience we inherit rather than reinvent.',
          ],
        },
        {
          heading: 'How your data is protected',
          body: [
            'Data is encrypted in transit — everything between your browser and Dyzack travels over TLS, the same encryption your bank uses.',
            'Data is encrypted at rest — what you store with us is encrypted on disk, so it is unreadable without the keys that protect it.',
          ],
        },
        {
          heading: 'Who can access it',
          body: [
            'Inside your organisation, you decide who sees what. Access is role-based: a care worker, a manager and a director each see only what their role needs.',
            'On higher tiers, single sign-on (SSO) lets your team use the login they already have, and audit logs record who did what and when — the trail inspectors and auditors ask for.',
            'Inside Dyzack, access to customer data is limited to the small number of people who need it to run and support the service, and it is logged.',
          ],
        },
        {
          heading: 'Reliability',
          body: [
            'Your data is backed up regularly, and backups are encrypted like everything else. AWS infrastructure is designed for high availability — built across multiple independent facilities so a single failure does not take your service down.',
            'If the worst happens and a security incident affects your data, we will tell you promptly and honestly — what happened, what it affects, and what we are doing about it.',
          ],
        },
        {
          heading: 'Your data is yours',
          body: [
            'You can export your data at any time, in standard formats. There is no lock-in: if you leave, your data leaves with you.',
            'When you ask us to delete something, it is deleted — including from backups as they cycle. We never sell your data, and we never use it to advertise at you.',
          ],
        },
        {
          heading: 'Compliance',
          body: [
            'We process personal data in line with UK GDPR, and every customer subscription includes a data processing agreement as standard. You are the controller of your organisation’s data; we are the processor, and we act only on your instructions.',
            'We are working towards Cyber Essentials certification. We will update this page as certifications are achieved — and we will never claim one we do not hold.',
          ],
        },
        {
          heading: 'Security questions',
          body: [
            'If you have a security question — or you think you have found a vulnerability — email hello@dyzack.com and it will reach the right person. We take every report seriously and respond promptly.',
          ],
        },
      ]}
    />
  )
}
