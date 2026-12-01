import LegalPage from './LegalPage'

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="July 2026"
      intro="We keep privacy simple because we collect so little. This policy explains what this website gathers, why, and the rights you have over it."
      sections={[
        {
          heading: 'What this website collects',
          body: [
            'This marketing website is designed to respect you. It does not use advertising trackers, does not sell data, and does not build profiles.',
            'If you contact us, we receive your name, email address and message — because you sent them. Our contact form opens your own email application; nothing is stored on this website by that form.',
          ],
        },
        {
          heading: 'Technical data',
          body: [
            'Like most websites, our hosting may record standard technical logs (such as IP address, browser type and pages visited) for security and performance. These logs are kept for a limited period and are never used for marketing.',
          ],
        },
        {
          heading: 'Cookies and local storage',
          body: [
            'This site stores a small preference in your browser — your chosen currency — using your browser’s own storage. It never leaves your device and contains no personal information.',
          ],
        },
        {
          heading: 'Product data',
          body: [
            'Data processed inside the Dyzack applications is governed by the subscription agreement and each product’s own Privacy Notice — for example /apps/dxhr/privacy — linked at the foot of every product page. In short: your business data belongs to you, is processed only to provide the service, and is exportable at any time.',
          ],
        },
        {
          heading: 'Your rights',
          body: [
            'Under UK data protection law you have the right to access, correct, delete or restrict use of your personal data, and to complain to the Information Commissioner’s Office (ICO). To exercise any of these rights, email hello@dyzack.com.',
          ],
        },
        {
          heading: 'Changes',
          body: [
            'If this policy changes, the updated version will be posted here with a new "last updated" date.',
          ],
        },
      ]}
    />
  )
}
