import { IconArrowLeft } from "@tabler/icons-react";
import { Link } from "react-router-dom";
import { useEffect } from "react";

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
    id: "who-we-are",
    title: "1. Who we are and what this covers",
    paragraphs: [
      "PawketDoc is a pet health record system. This Privacy Policy explains how we collect, use, share, store, and protect personal data in line with the Data Privacy Act of 2012 (Republic Act No. 10173), its Implementing Rules and Regulations, and National Privacy Commission issuances.",
      "PawketDoc acts as the personal information controller for the account data you give us. Pet records you enter are linked to you as the owner.",
    ],
  },
  {
    id: "data-we-collect",
    title: "2. Personal data we collect",
    paragraphs: [
      "We collect only what the service needs (data minimization).",
    ],
    items: [
      "Account data: first name, last name, email address, city or municipality, role, and a securely hashed password.",
      "Pet data you enter: pet profile, health records, appointments, and uploaded documents.",
      "Veterinarian and LGU accounts: clinic name, PRC license number or authorization document, used only for verification.",
      "Consent record: the date and version of the policy you accepted.",
      "Activity logs: security and audit entries such as logins, sharing, exports, and deletions.",
    ],
  },
  {
    id: "why-we-use-it",
    title: "3. Why we use your data (purpose and legal basis)",
    paragraphs: [
      "We process your data on the basis of your consent and to provide the service you signed up for: keeping and sharing pet records, verifying professional accounts, sending account and appointment emails, and keeping the system secure.",
      "We do not sell your personal data and do not use it for advertising.",
    ],
  },
  {
    id: "sharing",
    title: "4. Who can see your data",
    paragraphs: [
      "Only you decide who sees your pet's records. You can share with a veterinarian, create a temporary link that expires after 15 minutes, or stop sharing at any time, which removes your share links and revokes access. Owner names are not shown to people a pet is shared with.",
      "Administrators can see account details needed to manage the system. Service providers that host files and send email process data for us under our instructions.",
    ],
  },
  {
    id: "retention",
    title: "5. How long we keep data",
    paragraphs: [
      "We keep your data while your account is active. When you delete your account, your personal details are anonymized and your sharing links and access grants are removed. Pet profiles and veterinarian-written records are kept, because they document professional veterinary services; by accepting this policy you agree that if you delete a pet that has veterinarian-written records, those records are kept, without the pet’s name or photo and no longer linked to your account. We remind you of this before the pet is deleted. Audit logs are automatically deleted after 12 months.",
    ],
  },
  {
    id: "your-rights",
    title: "6. Your rights under RA 10173",
    paragraphs: ["You have the right to:"],
    items: [
      "Be informed about how your data is processed.",
      "Access your data: use the data export, which includes a profile file.",
      "Correct your data: edit your profile in your account.",
      "Erase or block your data: delete your account or a pet. Veterinarian-written records are kept (see section 5), but are no longer linked to you.",
      "Object to processing or withdraw consent, which may mean we can no longer provide the service.",
      "Data portability: the export is provided as CSV files.",
      "Be indemnified for damages caused by inaccurate, unlawfully obtained, or unauthorized use of your data.",
      "File a complaint with the National Privacy Commission (privacy.gov.ph).",
    ],
  },
  {
    id: "security",
    title: "7. Security and breaches",
    paragraphs: [
      "We use organizational, physical, and technical safeguards, including hashed passwords, access controls by role, rate limiting, and audit logging.",
      "If a breach affects your personal data in a way that risks serious harm, we will notify you and the National Privacy Commission within 72 hours of knowing about it, as required by law.",
    ],
  },
  {
    id: "privacy-contact",
    title: "8. Contact our privacy lead",
    paragraphs: [
      "Privacy lead: Shene Andrea Caritativo, PawketDoc team.",
      "Email: lr.sacaritativo@mmdc.mcl.edu.ph",
      "Send access, correction, deletion, or complaint requests to this contact. We will respond promptly.",
    ],
  },
  {
    id: "policy-changes",
    title: "9. Changes to this policy",
    paragraphs: [
      "If we make material changes we will update this page and, where required, ask for your consent again. Version: October 2026.",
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
  }) => {
    useEffect(() => {
      const hash = window.location.hash;

      if (!hash) return;

      const id = decodeURIComponent(hash.slice(1));

      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({
          behavior: "auto",
          block: "start",
        });
      });
    }, []);

    return (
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
  };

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
