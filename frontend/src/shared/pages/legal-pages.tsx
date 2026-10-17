import { IconArrowLeft } from "@tabler/icons-react";
import { Link } from "react-router-dom";

type LegalSection = {
  id: string;
  title: string;
  paragraphs: string[];
  items?: string[];
};

const termsSections: LegalSection[] = [
  {
    id: "using-pawketdoc",
    title: "1. Using PawketDoc",
    paragraphs: [
      "PawketDoc helps pet owners and veterinary professionals organize, manage, and share pet health records. You may use the service only for lawful purposes and in accordance with these terms.",
      "You are responsible for the information you add to your account and for checking that records are accurate before relying on them. PawketDoc is a record-management tool and does not provide veterinary advice, diagnosis, or emergency care.",
    ],
  },
  {
    id: "your-account",
    title: "2. Your account",
    paragraphs: [
      "Keep your account credentials secure and do not share access to your account with anyone who is not authorized to use it. You are responsible for activity that occurs through your account.",
      "If you use PawketDoc on behalf of a clinic, organization, or local government office, you confirm that you have permission to manage the records and invite the people you share them with.",
    ],
  },
  {
    id: "sharing-and-access",
    title: "3. Sharing and access",
    paragraphs: [
      "PawketDoc includes tools for sharing pet information with veterinarians and other people you choose. Review recipients and access permissions carefully before sharing, and remove access when it is no longer needed.",
      "Anyone who receives a shared record may be able to view the information for as long as access remains active. You should not share records containing another person’s information unless you have permission to do so.",
    ],
  },
  {
    id: "acceptable-use",
    title: "4. Acceptable use",
    paragraphs: [
      "You must not misuse the service, interfere with its operation, attempt to access another person’s account, upload malicious content, or use PawketDoc to violate another person’s rights or applicable law.",
    ],
  },
  {
    id: "changes-and-availability",
    title: "5. Changes and availability",
    paragraphs: [
      "We may update the service or these terms as PawketDoc evolves. We will make reasonable efforts to communicate material changes. The service may occasionally be unavailable for maintenance, updates, or circumstances outside our control.",
    ],
  },
  {
    id: "terms-contact",
    title: "6. Contact",
    paragraphs: [
      "If you have questions about these terms or need help with your account, contact the PawketDoc administrator or support contact provided by your organization.",
    ],
  },
];

const privacySections: LegalSection[] = [
  {
    id: "information-we-handle",
    title: "1. Information we handle",
    paragraphs: [
      "PawketDoc handles information you provide when you create an account and manage pet records. This may include your name, contact details, account information, pet details, medical records, uploaded documents, appointments, and sharing activity.",
      "We also receive technical information needed to operate the service, such as authentication details, security logs, cookies, and basic usage information.",
    ],
  },
  {
    id: "how-we-use-information",
    title: "2. How we use information",
    paragraphs: [
      "We use information to provide and secure PawketDoc, keep records available to authorized users, process sharing requests, send service-related messages, maintain audit logs, and improve reliability.",
      "We do not use pet records to provide veterinary diagnosis or treatment. Please seek advice from a qualified veterinarian when your pet needs medical care.",
    ],
  },
  {
    id: "verification-documents",
    title: "3. Verification documents",
    paragraphs: [
      "When veterinarians or local government units (LGUs) request verified access, we may collect and review documents they submit to confirm their identity, professional or organizational affiliation, and authority to use PawketDoc.",
      "These documents are used to assess authenticity, support account approval, maintain verification records, and protect pet owners and their data from unauthorized access. Access to verification documents is limited to people who need it for these purposes.",
    ],
  },
  {
    id: "sharing",
    title: "4. Sharing",
    paragraphs: [
      "Information is shared with the recipients you authorize through PawketDoc and with service providers that help us operate the application, such as hosting, storage, email, and security providers.",
      "We may disclose information when required by law, to protect the security of the service, or to prevent fraud and abuse. We do not sell your personal information.",
    ],
  },
  {
    id: "storage-and-security",
    title: "5. Storage and security",
    paragraphs: [
      "We use administrative, technical, and organizational safeguards intended to protect information from unauthorized access, alteration, or loss. No online service can guarantee absolute security, so protect your credentials and tell your administrator if you notice suspicious activity.",
    ],
  },
  {
    id: "cookies",
    title: "6. Cookies and authentication",
    paragraphs: [
      "PawketDoc uses essential cookies and similar browser storage to keep you signed in, maintain your session, protect authenticated requests, and remember security-related settings. These cookies are necessary for the authenticated parts of the service to work.",
      "We do not use authentication cookies to sell personal information or track you across unrelated websites. You can clear or block cookies in your browser, but doing so may sign you out or prevent PawketDoc from working correctly.",
    ],
  },
  {
    id: "your-choices",
    title: "7. Your choices",
    paragraphs: [
      "You can review and update information in your account and manage sharing permissions from within PawketDoc. For requests to access, correct, export, or delete information that you cannot manage yourself, contact the PawketDoc administrator or support contact provided by your organization.",
    ],
  },
  {
    id: "privacy-updates-and-contact",
    title: "8. Updates and contact",
    paragraphs: [
      "We may update this policy when the service or applicable requirements change. The latest version will be posted on this page. For privacy questions or requests, contact the PawketDoc administrator or support contact provided by your organization.",
    ],
  },
];

const LegalPage = ({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: LegalSection[];
}) => (
  <div className="min-h-screen bg-white text-black">
    <header className="bg-white shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link to="/login" aria-label="PawketDoc home">
          <img src="/pawlogo.png" alt="PawketDoc" className="h-10 w-45" />
        </Link>
        <Link
          to="/login"
          className="inline-flex items-center gap-2 text-sm font-semibold text-black transition-opacity hover:opacity-60"
        >
          <IconArrowLeft size={17} />
          Back to sign in
        </Link>
      </div>
    </header>

    <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-black">{intro}</p>
      </div>

      <div className="grid gap-12 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-8 lg:self-start">
          <h2 className="text-sm font-bold uppercase tracking-wide">
            Contents
          </h2>
          <nav aria-label={`${title} contents`} className="mt-4">
            <ol className="space-y-3 text-sm">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    className="text-black underline-offset-4 hover:underline"
                    href={`#${section.id}`}
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <div className="space-y-10">
          {sections.map((section) => (
            <section id={section.id} key={section.id} className="scroll-mt-8">
              <h2 className="text-lg font-semibold text-black">
                {section.title}
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-7 text-black">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.items && (
                  <ul className="list-disc space-y-2 pl-5">
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  </div>
);

export const TermsPage = () => (
  <LegalPage
    title="Terms of Service"
    intro="These terms explain the rules for using PawketDoc, a secure place to organize and share your pet’s health records."
    sections={termsSections}
  />
);

export const PrivacyPage = () => (
  <LegalPage
    title="Privacy Policy"
    intro="This policy explains what information PawketDoc handles, why we use it, and the choices available to you."
    sections={privacySections}
  />
);
