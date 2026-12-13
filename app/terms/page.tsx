import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms & Conditions & Disclaimer | NexGen Consultants Hyderabad",
  description:
    "Terms of service, transparent counselling policy, and visa/admissions disclaimer for NexGen Education & Migration Consultants, Ameerpet, Hyderabad.",
};

export default function TermsPage() {
  return (
    <>
      <section
        className="page-banner"
        style={{ "--banner-img": "url('/images/header-services.jpg')" } as React.CSSProperties}
      >
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Terms &amp; Conditions</span>
          </div>
          <h1>Terms, Conditions &amp; Disclaimer</h1>
          <p>Transparent guidelines governing overseas education counselling, university applications, and visa support.</p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "860px" }}>
          <div className="card" style={{ padding: "40px" }}>
            <span className="card-badge">Compliance &amp; Transparency</span>
            <h2 style={{ marginBottom: "16px" }}>1. Scope of Advisory Services</h2>
            <p style={{ marginBottom: "20px" }}>
              NexGen Education &amp; Migration Consultants provides academic counselling, university shortlisting, SOP/LOR guidance, test preparation, and student visa documentation assistance. Final admission offers and scholarships remain at the sole discretion of the respective universities.
            </p>

            <h2 style={{ marginBottom: "16px" }}>2. Visa &amp; Immigration Disclaimer</h2>
            <p style={{ marginBottom: "20px" }}>
              While we maintain a 98% student visa approval track record through thorough document audits and mock interviews, all visa approvals or refusals are decided exclusively by the respective national embassies and immigration departments (e.g., Department of Home Affairs Australia, UKVI, US Department of State, IRCC Canada).
            </p>

            <h2 style={{ marginBottom: "16px" }}>3. Authenticity of Student Documents</h2>
            <p style={{ marginBottom: "20px" }}>
              Students and sponsors must provide 100% genuine academic, employment, and financial records. NexGen follows a strict zero-tolerance policy toward forged or misrepresented documents.
            </p>

            <h2 style={{ marginBottom: "16px" }}>4. Estimates &amp; Fees</h2>
            <p>
              Tuition fees, living costs, and scholarship figures shown on this website are indicative estimates and subject to annual university and exchange-rate updates. For official fee schedules, contact our Ameerpet office at{" "}
              <strong>+91 91601 61616</strong> or <strong>+91 89773 72777</strong>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
