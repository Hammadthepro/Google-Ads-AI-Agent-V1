
const sections = [
  {
    title: "1. Acceptance of Terms",
    content: [
      "These Terms of Service (" +
        '"Terms") govern your access to and use of Google Ads AI Agent ("the Service"). By accessing or using the Service, you agree to these Terms.",
      "If you do not agree to these Terms, you must not access or use the Service.",
      "You represent that you have the legal authority to accept these Terms on your own behalf or on behalf of the business or organization you represent."
    ]
  },
  {
    title: "2. Description of the Service",
    content: [
      "Google Ads AI Agent is an AI-assisted platform designed to support Google Ads research, campaign planning, keyword research, campaign creation, advertising content generation, campaign monitoring, optimisation, and reporting.",
      "Features and integrations may change, be added, suspended, or discontinued as the Service develops.",
      "The Service does not guarantee advertising approval, campaign performance, leads, sales, conversions, revenue, or a particular return on advertising spend."
    ]
  },
  {
    title: "3. Account and Access",
    content: [
      "You are responsible for maintaining the confidentiality of your account credentials and for activities performed through your account.",
      "You must provide accurate information and promptly update information that becomes inaccurate.",
      "You must notify us if you suspect unauthorized access to your account.",
      "You must not share access in a way that violates these Terms or applicable law."
    ]
  },
  {
    title: "4. Google Ads Authorization",
    content: [
      "Certain features require you to connect a Google Ads account and authorize access through Google's authorization process.",
      "You are responsible for selecting the correct account, reviewing the requested permissions, and ensuring that you have authority to authorize access to the account.",
      "Your use of Google Ads remains subject to Google's applicable terms, policies, and advertising requirements.",
      "You may revoke the Service's access through your Google Account. Some Service features may stop functioning after authorization is revoked."
    ]
  },
  {
    title: "5. AI-Generated Content and Recommendations",
    content: [
      "The Service may generate keywords, campaign structures, advertisements, budget suggestions, targeting recommendations, research summaries, and other outputs using artificial intelligence.",
      "AI-generated outputs may contain inaccurate, incomplete, outdated, or unsuitable information. They are provided as decision-support material and are not a guarantee of results.",
      "You must independently review and verify campaign settings, keywords, advertisements, targeting, budgets, landing pages, and other outputs before using them.",
      "You remain responsible for deciding whether to approve, publish, modify, or discontinue any campaign or recommendation."
    ]
  },
  {
    title: "6. Campaign Approval and Advertising Activity",
    content: [
      "Where the Service provides approval or confirmation workflows, you are responsible for reviewing the relevant campaign details before authorizing changes.",
      "You are responsible for the advertising activity conducted through your Google Ads account, including campaign budgets, bids, targeting, advertisements, landing pages, and account settings.",
      "You must monitor your advertising accounts and spending independently. The Service may not detect every error, policy issue, performance change, or unexpected charge.",
      "Google may review, restrict, reject, suspend, or modify advertising accounts and campaigns under its own policies. We do not control Google's decisions."
    ]
  },
  {
    title: "7. User Responsibilities and Prohibited Use",
    content: [
      "You agree to use the Service lawfully and in accordance with these Terms and applicable third-party policies.",
      "You must not use the Service to create or distribute unlawful, misleading, fraudulent, infringing, or harmful content.",
      "You must not attempt unauthorized access, interfere with the Service, introduce malicious code, reverse engineer restricted components, or abuse integrations or infrastructure.",
      "You must not use the Service in a way that violates Google's terms, advertising policies, API policies, or the rights of another person or organization."
    ]
  },
  {
    title: "8. Third-Party Services",
    content: [
      "The Service may integrate with Google and other external providers, including AI, hosting, analytics, research, and data services.",
      "Third-party services are operated independently and may be subject to separate terms, privacy policies, availability conditions, and charges.",
      "We are not responsible for the independent operation, decisions, policies, or availability of third-party services."
    ]
  },
  {
    title: "9. Fees and Payments",
    content: [
      "If paid plans or features are offered, applicable prices, billing periods, usage limits, and payment terms will be presented before purchase.",
      "You are responsible for applicable subscription charges and any separate fees charged by Google or other third-party providers.",
      "Unless otherwise stated or required by applicable law, fees already paid are non-refundable."
    ]
  },
  {
    title: "10. Intellectual Property",
    content: [
      "The Service, including its software, design, branding, and underlying materials, is owned by or licensed to the Service operator and is protected by applicable intellectual property laws.",
      "You retain rights to information and materials you provide, subject to the permissions needed to operate the Service.",
      "You are responsible for ensuring that materials you submit or use in advertisements do not violate another party's intellectual property or other legal rights.",
      "Subject to applicable law and third-party terms, you may use outputs generated for your account in connection with your business activities."
    ]
  },
  {
    title: "11. Availability and Changes",
    content: [
      "We aim to maintain the availability of the Service but do not guarantee uninterrupted, error-free, or continuous operation.",
      "Features may be updated, modified, temporarily suspended, or discontinued for maintenance, security, technical, or business reasons.",
      "We may restrict access where reasonably necessary to protect the Service, users, or third parties."
    ]
  },
  {
    title: "12. Disclaimer of Warranties",
    content: [
      'To the maximum extent permitted by applicable law, the Service is provided "as is" and "as available".',
      "We disclaim warranties not expressly stated in these Terms, including implied warranties of merchantability, fitness for a particular purpose, availability, and non-infringement, to the extent such disclaimers are permitted by law.",
      "We do not warrant that AI outputs will be accurate, that campaigns will be approved, or that the Service will achieve a particular advertising or business result."
    ]
  },
  {
    title: "13. Limitation of Liability",
    content: [
      "To the maximum extent permitted by applicable law, the Service operator will not be liable for indirect, incidental, special, consequential, exemplary, or punitive damages, loss of profits, loss of revenue, loss of data, or business interruption arising from or related to your use of the Service.",
      "We are not responsible for advertising spend, campaign performance, Google account suspensions, rejected advertisements, third-party outages, or decisions made using AI-generated recommendations.",
      "Nothing in these Terms excludes or limits liability that cannot legally be excluded or limited under applicable law."
    ]
  },
  {
    title: "14. Suspension and Termination",
    content: [
      "You may stop using the Service at any time and disconnect integrations you have authorized.",
      "We may suspend or terminate access where you materially violate these Terms, create a security risk, misuse the Service, or where suspension is reasonably necessary to comply with law.",
      "Termination does not automatically delete information already stored or retained under our Privacy Policy or by third-party providers."
    ]
  },
  {
    title: "15. Changes to These Terms",
    content: [
      "We may revise these Terms from time to time. Updated Terms will be published on this page with a revised date.",
      "Where required by law, we will provide notice of material changes. Continued use of the Service after updated Terms take effect constitutes acceptance of those changes where permitted by law."
    ]
  },
  {
    title: "16. Governing Law",
    content: [
      "These Terms are subject to applicable laws. Any governing law and dispute resolution provisions will be determined by the Service operator's place of establishment and applicable legal requirements.",
      "Nothing in these Terms removes any rights you may have under mandatory consumer protection laws."
    ]
  }
];

export default function TermsOfService() {
  return (
    <main className="min-h-screen bg-white px-5 py-12 text-gray-800">
      <article className="mx-auto max-w-4xl">
        <header className="mb-10 border-b border-gray-200 pb-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-600">
            Google Ads AI Agent
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900">
            Terms of Service
          </h1>
          <p className="mt-4 text-sm text-gray-500">
            Effective date: December 8, 2026
          </p>
          <p className="mt-5 leading-7">
            These Terms of Service ("Terms") govern your access to and use of
            Google Ads AI Agent, including its website, application, and
            related services ("Service").
          </p>
          <p className="mt-4 text-sm text-gray-600">
            Service operator: hammad siddiqui
            <br />
            Contact: [Your official contact email]
          </p>
        </header>

        <div className="space-y-9">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">
                {section.title}
              </h2>
              <div className="space-y-3 leading-7 text-gray-700">
                {section.content.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <section className="mt-10 border-t border-gray-200 pt-8">
          <h2 className="mb-3 text-xl font-semibold text-gray-900">
            17. Contact
          </h2>
          <p className="leading-7">
            If you have questions about these Terms, contact us at:
          </p>
          <p className="mt-3 font-medium text-gray-900">
            hammadsid1718@gmail.com
          </p>
        </section>

        <footer className="mt-12 border-t border-gray-200 pt-6 text-sm text-gray-500">
          © {new Date().getFullYear()} Google Ads AI Agent. All rights reserved.
        </footer>
      </article>
    </main>
  );
}
