import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | NexGen Education & Migration Consultants Hyderabad",
  description:
    "Read the Privacy Policy of NexGen Education & Migration Consultants, Ameerpet, Hyderabad regarding student academic records, passport confidentiality, and consultation data.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section
        className="page-banner"
        style={{ "--banner-img": "url('/images/header-services.jpg')" } as React.CSSProperties}
      >
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Privacy Policy</span>
          </div>
          <h1>Privacy Policy</h1>
          <p>How NexGen Education &amp; Migration Consultants protects your personal, academic, and visa documentation.</p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "860px" }}>
          <div className="card" style={{ padding: "40px" }}>
            <span className="card-badge">Effective: December 2026</span>
            <h2 style={{ marginBottom: "16px" }}>1. Information We Collect</h2>
            <p style={{ marginBottom: "20px" }}>
              When you book a free consultation, use our eligibility or cost tools, or apply to universities through NexGen Education &amp; Migration Consultants (4th Floor, 403, 7-168/1 Nagajyothi Residency, Dharam Karam Road, Ameerpet, Hyderabad, Telangana 500016), we may collect your name, phone number, email address, academic transcripts, test scores (IELTS/PTE/GRE), and financial/visa documents solely for admissions and visa counselling.
            </p>

            <h2 style={{ marginBottom: "16px" }}>2. How We Use Your Data</h2>
            <p style={{ marginBottom: "20px" }}>
              Your information is used strictly to evaluate university eligibility, submit applications to partner universities, prepare Statements of Purpose (SOP) and Genuine Student (GS) statements, coordinate education loans upon your request, and assist with student visa filings. We never sell or rent student contact details to third-party marketers.
            </p>

            <h2 style={{ marginBottom: "16px" }}>3. Document Confidentiality &amp; Security</h2>
            <p style={{ marginBottom: "20px" }}>
              Copies of passports, academic marksheets, and sponsor financial records are handled confidentially by authorized counselors and shared only with official university portals, partner banks (when requested by you), or relevant immigration authorities.
            </p>

            <h2 style={{ marginBottom: "16px" }}>4. Your Rights &amp; Contact</h2>
            <p>
              You may request access, correction, or deletion of your consultation records at any time by visiting our Ameerpet office or calling{" "}
              <strong>+91 91601 61616</strong> / <strong>+91 89773 72777</strong>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
