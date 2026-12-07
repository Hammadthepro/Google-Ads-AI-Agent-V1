
const sections = [
  {
    title: "1. Information We Collect",
    content: [
      "We may collect and process the following information depending on how you use the Service:",
      "Account information: name, email address, authentication identifiers, and account-related records.",
      "Business information: business name, website URL, business description, location, industry, and information you submit for advertising research.",
      "Campaign information: advertising objectives, budgets, target locations, keywords, search terms, campaign structures, advertisements, performance metrics, and conversion information made available through connected accounts.",
      "Integration information: API keys, OAuth access tokens, refresh tokens, and configuration details required to connect external services.",
      "Technical information: IP address, browser and device information, timestamps, application logs, and error records used for security and troubleshooting."
    ]
  },
  {
    title: "2. Google Ads Account Information",
    content: [
      "If you connect a Google Ads account, the Service accesses Google Ads information within the permissions you authorize.",
      "Depending on the features you use, this may include account identifiers, campaigns, ad groups, advertisements, keywords, campaign settings, and advertising performance information such as impressions, clicks, costs, and conversions.",
      "We use this information to provide campaign research, planning, management, monitoring, and reporting features requested by you.",
      "You can revoke the Service's Google account access through your Google Account security settings. Revoking access may prevent features that depend on Google Ads data from working."
    ]
  },
  {
    title: "3. How We Use Information",
    content: [
      "We use collected information to operate and maintain the Service, authenticate users, connect authorized accounts, research businesses and advertising opportunities, generate campaign plans and recommendations, support campaign management and monitoring, provide reporting, troubleshoot issues, maintain security, and respond to support requests.",
      "We do not sell personal information or Google user data."
    ]
  },
  {
    title: "4. Google API Data and Limited Use",
    content: [
      "Our use and transfer of information received from Google APIs complies with the Google API Services User Data Policy, including its Limited Use requirements.",
      "Google user data is used only to provide or improve user-facing features that are relevant to the functionality you request.",
      "We do not sell Google user data, use it for advertising or retargeting, or use it to train generalized artificial intelligence or machine-learning models.",
      "We do not transfer Google user data to third parties except as permitted by Google's policies, such as when necessary to provide a requested feature, comply with applicable law, or protect the Service and its users."
    ]
  },
  {
    title: "5. Artificial Intelligence and External Providers",
    content: [
      "The Service uses artificial intelligence to support research, campaign planning, analysis, recommendations, and related features.",
      "Depending on the feature and provider configuration, information you submit or authorize for processing may be sent to an AI provider. This may include business information, website content, campaign instructions, and other information needed to generate a requested result.",
      "External AI providers and other service providers may process information under their own terms, privacy policies, and data-processing practices. Their retention and processing practices may differ.",
      "Google user data is subject to the additional restrictions described in the Google API Data and Limited Use section above.",
      "AI-generated results may be inaccurate, incomplete, or unsuitable for your business. You are responsible for reviewing generated content before relying on it."
    ]
  },
  {
    title: "6. Sharing of Information",
    content: [
      "We may share information with service providers that help us operate the Service, including hosting, database, infrastructure, security, AI, analytics, and research providers.",
      "Information may also be exchanged with Google and other integrations when you authorize and use those features.",
      "We may disclose information where required by law, in response to valid legal requests, to protect our rights or users, or to investigate security incidents.",
      "We do not sell personal information or Google user data to third parties."
    ]
  },
  {
    title: "7. Data Storage and Security",
    content: [
      "We use technical and organizational safeguards designed to protect information against unauthorized access, loss, misuse, alteration, or disclosure.",
      "Integration credentials and tokens stored by the Service are encrypted at rest using application-level encryption.",
      "Access to stored information is subject to application and infrastructure security controls.",
      "No method of electronic storage or internet transmission is completely secure. We cannot guarantee absolute security."
    ]
  },
  {
    title: "8. Data Retention and Deletion",
    content: [
      "We retain information for as long as reasonably necessary to provide the Service, maintain account functionality, meet operational requirements, resolve disputes, enforce agreements, and comply with applicable law.",
      "Retention periods may vary depending on the type of information, system requirements, backups, and third-party provider practices.",
      "You may contact us to request access to, correction of, or deletion of information associated with your account, subject to applicable law and legitimate retention requirements.",
      "Disconnecting an integration stops future access through that authorization but does not automatically delete information previously stored in the Service or by external providers."
    ]
  },
  {
    title: "9. Your Choices and Rights",
    content: [
      "Depending on applicable law, you may have rights to request access to, correction of, or deletion of your personal information, or to object to or restrict certain processing.",
      "You may disconnect integrations, revoke Google authorization, and stop using the Service.",
      "To make a privacy request, contact us using the contact details below. We may need to verify your identity before processing a request."
    ]
  },
  {
    title: "10. Cookies and Technical Data",
    content: [
      "The Service and its infrastructure may use cookies or similar technologies necessary for authentication, session management, security, and application functionality.",
      "You can manage cookies through your browser settings. Disabling certain cookies may affect the operation of the Service."
    ]
  },
  {
    title: "11. Children's Privacy",
    content: [
      "The Service is not intended for children under the age of 13, and we do not knowingly collect personal information from children under 13."
    ]
  },
  {
    title: "12. International Processing",
    content: [
      "Your information may be processed or stored in countries other than the country where you live, depending on the location of our hosting and service providers. Those countries may have different data protection laws."
    ]
  },
  {
    title: "13. Changes to This Policy",
    content: [
      "We may update this Privacy Policy from time to time. Changes will be published on this page with an updated revision date. Your continued use of the Service after changes take effect constitutes acceptance of the updated policy, where permitted by law."
    ]
  }
];

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-white px-5 py-12 text-gray-800">
      <article className="mx-auto max-w-4xl">
        <header className="mb-10 border-b border-gray-200 pb-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-600">
            Google Ads AI Agent
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-gray-500">
            Effective date: December 8, 2026
          </p>
          <p className="mt-5 leading-7">
            This Privacy Policy explains how Google Ads AI Agent ("we", "us",
            or "our") collects, uses, stores, and shares information when you
            access or use our website, application, and related services
            (collectively, the "Service").
          </p>
          <p className="mt-4 text-sm text-gray-600">
            Service operator: hammad siddiqui
            <br />
            Contact: hammadsid1718@gmail.com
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
            14. Contact Us
          </h2>
          <p className="leading-7">
            For questions, concerns, or requests relating to this Privacy
            Policy or your personal information, contact:
          </p>
          <p className="mt-3 font-medium text-gray-900">
            [Your official contact email]
          </p>
        </section>

        <footer className="mt-12 border-t border-gray-200 pt-6 text-sm text-gray-500">
          © {new Date().getFullYear()} Google Ads AI Agent. All rights reserved.
        </footer>
      </article>
    </main>
  );
}
