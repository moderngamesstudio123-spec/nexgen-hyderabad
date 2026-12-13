import type { Metadata } from "next";
import Link from "next/link";
import VisaChecklist from "@/components/VisaChecklist";

export const metadata: Metadata = {
  title: "Overseas Education Services | SOP, Student Visa & Education Loan",
  description:
    "Complete study abroad services in Ameerpet, Hyderabad: free profile evaluation, university shortlisting, SOP & LOR writing services, education loan assistance, and 98% student visa filing.",
  keywords: [
    "SOP writing services for abroad education",
    "student visa consultants Hyderabad",
    "education loan for study abroad Hyderabad",
    "overseas education services Hyderabad",
    "Australia Subclass 500 visa Hyderabad",
  ],
};

export default function ServicesPage() {
  return (
    <>
      <section
        className="page-banner"
        style={{ "--banner-img": "url('/images/header-services.jpg')" } as React.CSSProperties}
      >
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Services</span>
          </div>
          <h1>White-Glove Study Abroad Services</h1>
          <p>
            Structured, transparent, and personalized support—from career mapping and SOP editorial review to education loans and student visa approvals.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header centered">
            <span className="eyebrow">360° Student Support</span>
            <h2>Every Milestone Handled by Specialists</h2>
          </div>

          <div className="grid-3">
            {[
              { step: "Step 01", title: "Profile Evaluation & Career Mapping", desc: "Deep-dive assessment of your CGPA, backlogs, work experience, and budget to identify high-ROI degrees aligned with global skill shortages." },
              { step: "Step 02", title: "University Shortlisting & Fee Waivers", desc: "Curated 6-university portfolio (Ambitious, Target, Safe) with ₹0 processing fees and application fee waivers across 300+ partner institutions." },
              { step: "Step 03", title: "SOP, LOR & GS Editorial Desk", desc: "Compelling Statements of Purpose, academic Letters of Recommendation, and Australian Genuine Student (GS) narratives crafted without generic templates." },
              { step: "Step 04", title: "Education Loan & Forex Desk", desc: "Fast-track sanction letters for collateral & non-collateral study loans through SBI, Bank of Baroda, HDFC Credila, Axis Bank, and Prodigy Finance." },
              { step: "Step 05", title: "Visa Filing & Mock Interviews", desc: "Meticulous financial & sponsor verification for Australia Subclass 500, UK Student Route, Canada Study Permit, and US F-1 mock interview drills." },
              { step: "Step 06", title: "Accommodation & Pre-Departure", desc: "Verified student housing, OSHC/health insurance, international SIM cards, forex cards, and pre-departure briefings in Hyderabad." },
            ].map((s) => (
              <article key={s.step} className="card">
                <span className="card-badge">{s.step}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <VisaChecklist />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-banner">
            <div>
              <span className="eyebrow" style={{ color: "var(--secondary)" }}>
                100% Transparent Policy
              </span>
              <h2>₹0 Processing Fee for Partner Universities</h2>
              <p>
                As official representatives of 750+ global universities, NexGen charges zero counselling or application processing fees for partner institutions—with full clarity on every step.
              </p>
            </div>
            <Link href="/contact" className="btn btn-gold">
              Schedule Free Audit
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
