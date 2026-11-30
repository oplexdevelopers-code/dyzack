import LegalPage from './LegalPage'

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      updated="July 2026"
      intro="These terms govern your use of the Dyzack website and outline the basis on which our applications are provided. By using this website you accept these terms."
      sections={[
        {
          heading: 'Who we are',
          body: [
            'This website is operated by the owners of the Dyzack platform ("Dyzack", "we", "us"), trading as Dyzack. Our UK company registration is being completed; once registered, our company name, number and registered office will appear here and in every customer agreement. References to "the applications" mean the eight Dyzack applications — DxLink, DxTime, DxHR, DxDocs, DxVoice, DxProp, DxFinance and DxKey.',
          ],
        },
        {
          heading: 'Using this website',
          body: [
            'The content of this website is provided for general information about our products and services. It does not constitute advice, an offer, or a binding quotation. Product descriptions, features and prices shown are indicative and may change as products evolve.',
            'You may not misuse this website — including attempting unauthorised access, introducing malicious code, or scraping content in bulk.',
          ],
        },
        {
          heading: 'Intellectual property',
          body: [
            'The Dyzack name, the Dx product names, the Dyzack logo and all content on this website — including text, imagery, film and sound — are owned by or licensed to the operator of this website. You may not reproduce them without written permission.',
          ],
        },
        {
          heading: 'Product terms',
          body: [
            'Use of the applications is governed by separate subscription agreements provided at sign-up or order. Where those agreements and this website differ, the subscription agreement prevails.',
          ],
        },
        {
          heading: 'How subscriptions are measured',
          body: [
            'Each application is billed for the people it works for — never for the people it merely touches. Unless your subscription agreement states otherwise, "per user" means:',
            'Your seats are yours. A paid seat is a licence you own for the duration of your subscription — assign it to anyone in your organisation, and reassign it as your team changes. When someone leaves, suspend their account and the seat remains yours: assign it to a different person, with a fresh username and a clean history, after a seven-day cooling period from suspension. We turn seat reassignments around within 24 hours. Additional seats can be added to your subscription at any time and used however you choose. This applies to every Dyzack application billed per person.',
            'DxLink — per person on the platform, including contractors and any account with access beyond a single channel. External guests invited to a single channel are free, limited to five guests per paid seat. Single organisations above 250 seats are invited to contact us for a rate built around their size. DxTime — per person with an account, whether they clock in, manage or schedule; a manager who also clocks in needs only one seat. Seats are ideal for temporary and seasonal staff — assign a seat when they start, reclaim it when they finish, and reassign it under the same seat terms. DxHR — per employee on the system; archived records are free. DxFinance — per person using the platform; customers, suppliers and companies are unlimited within a single business group. Accountancy practices and payroll bureaux managing client companies are priced separately — please contact us. DxDocs — per organisation, with unlimited people on every plan; one registered location is included, and additional locations are billed per location per month. DxVoice — per business line, measured by call minutes; every plan includes a dedicated number or call forwarding from your existing one. DxProp — per portfolio, measured by units, with unlimited logins and tenants always reporting free; Essential covers portfolios of up to 20 units, Pro up to 100 units and Max is unlimited. DxKey — per household or person, measured by monthly documents; Personal covers one person, Family up to five people and Family+ up to eight, with additional people, storage or document allowances available on any plan.',
            'Dyzack Suite subscriptions include all eight applications under one per-organisation rate, priced in bands by the number of people in your organisation; every person within your band is included at no extra cost.',
          ],
        },
        {
          heading: 'DxTransition',
          body: [
            'Migration of your existing data into Dyzack ("DxTransition") is a professional service, scoped and quoted individually before work begins — from £495 per application. A fixed quotation is provided once we have reviewed your data, so the price you agree is the price you pay.',
            'Launch offer — from time to time we offer introductory terms to new subscribers, such as a discount on the first twelve months of an annual plan or complimentary implementation. Each offer is stated at the point of subscription, applies for a limited period, may be withdrawn without notice, and is confirmed in each subscription agreement.',
          ],
        },
        {
          heading: 'Liability',
          body: [
            'We work hard to keep this website accurate and available, but it is provided "as is". To the extent permitted by law, we exclude liability for any loss arising from reliance on this website or from its unavailability. Nothing in these terms excludes liability that cannot be excluded by law.',
          ],
        },
        {
          heading: 'Governing law',
          body: [
            'These terms are governed by the laws of England and Wales, and the courts of England and Wales have exclusive jurisdiction.',
          ],
        },
        {
          heading: 'Contact',
          body: [
            'Questions about these terms: hello@dyzack.com.',
          ],
        },
      ]}
    />
  )
}
