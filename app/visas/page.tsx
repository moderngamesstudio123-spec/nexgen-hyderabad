import type { Metadata } from "next";
import Link from "next/link";
import VisaChecklist from "@/components/VisaChecklist";

export const metadata: Metadata = {
  title: "Student Visas & Immigration Guidance Hyderabad | 98% Visa Success",
  description:
    "Expert student visa consultants in Ameerpet, Hyderabad for Australia Subclass 500, UK Student Route, USA F-1, Canada Study Permit & Germany Student Visa. 98% approval rate.",
  keywords: [
    "student visa consultants in Hyderabad",
    "Australia student visa consultants Hyderabad",
    "UK student visa Hyderabad",
    "USA F1 visa mock interview Hyderabad",
    "Canada study permit consultants Hyderabad",
  ],
};

export default function VisasPage() {
  return (
    <>
      <section
        className="page-banner"
        style={{ "--banner-img": "url('/images/header-services.jpg')" } as React.CSSProperties}
      >
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Visas</span>
          </div>
          <h1>Student Visas &amp; Post-Study Work Pathways</h1>
          <p>
            Zero-error visa documentation, Genuine Student (GS) / SOP editorial review, and 1-on-1 mock visa interviews at our Ameerpet, Hyderabad office—achieving a 98% approval rate.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header centered">
            <span className="eyebrow">Country-Wise Visa Expertise</span>
            <h2>Global Student Visa Programs We Handle</h2>
            <p>End-to-end financial verification, sponsor documentation, and embassy interview preparation.</p>
          </div>

          <div className="grid-3">
            {[
              {
                badge: "Australia • Subclass 500",
                title: "Australia Student Visa",
                desc: "Complete CoE verification, Genuine Student (GS) statement drafting, OSHC cover, and Subclass 485 Post-Study Work (2–4 years) pathway planning.",
                meta: ["Processing: 2–4 Weeks", "PSW: Subclass 485"],
              },
              {
                badge: "UK • Student Route",
                title: "UK Student Visa (UKVI)",
                desc: "CAS verification, 28-day bank fund compliance, IHS payment support, TB test guidance in Hyderabad, and 2-year Graduate Route stay-back.",
                meta: ["Priority Option Available", "PSW: 2 Years"],
              },
              {
                badge: "USA • F-1 Visa",
                title: "USA F-1 Student Visa",
                desc: "I-20 review, DS-160 accuracy check, SEVIS I-901 guidance, and 3 rounds of intensive mock F-1 visa interviews for Hyderabad Consulate.",
                meta: ["STEM OPT: 36 Months", "Mock Interview Drills"],
              },
              {
                badge: "Canada • Study Permit",
                title: "Canada Study Permit",
                desc: "Provincial Attestation Letter (PAL) tracking, GIC setup, upfront medicals, and Post-Graduation Work Permit (PGWP) up to 3 years.",
                meta: ["PAL & GIC Support", "PGWP: Up to 3 Years"],
              },
              {
                badge: "Germany • National D",
                title: "Germany Student Visa",
                desc: "APS certificate verification, blocked account (Sperrkonto) opening, and VFS Hyderabad appointment preparation for tuition-free universities.",
                meta: ["APS Guidance", "Job Seeker: 18 Months"],
              },
              {
                badge: "Ireland & NZ",
                title: "Ireland & New Zealand Visas",
                desc: "Full financial sponsorship documentation, education loan sanction alignment, and Stamp 1G / NZ Post-Study Work visa pathways.",
                meta: ["PSW: 2–3 Years", "Zero-Error Filing"],
              },
            ].map((v) => (
              <article key={v.title} className="card">
                <span className="card-badge">{v.badge}</span>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
                <div className="card-meta">
                  {v.meta.map((m) => (
                    <span key={m}>{m}</span>
                  ))}
                </div>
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

      <section className="section-sm">
        <div className="container">
          <div className="cta-banner">
            <div>
              <h2>Need a Free Visa Profile &amp; Financial Audit?</h2>
              <p>Visit our Ameerpet, Hyderabad office to get your sponsor documents, education loan, and SOP/GS statement verified before filing.</p>
            </div>
            <Link href="/contact" className="btn btn-gold">
              Book Free Consultation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
