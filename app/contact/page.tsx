import type { Metadata } from "next";
import Link from "next/link";
import ConsultationForm from "@/components/ConsultationForm";

export const metadata: Metadata = {
  title: "Contact NexGen Consultants Ameerpet | Book Free Consultation",
  description:
    "Book a free study abroad consultation at NexGen Education & Migration Consultants—4th Floor, 403, 7-168/1 Nagajyothi Residency, Dharam Karam Road, Ameerpet, Hyderabad. Call +91 91601 61616 or +91 89773 72777.",
  keywords: [
    "study abroad consultants in Ameerpet Hyderabad",
    "overseas education consultants Dharam Karam Road Ameerpet",
    "book free study abroad counselling Hyderabad",
    "NexGen Consultants contact",
  ],
};

export default function ContactPage() {
  return (
    <>
      <section
        className="page-banner"
        style={{ "--banner-img": "url('/images/test-prep-lounge.jpg')" } as React.CSSProperties}
      >
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Contact</span>
          </div>
          <h1>Book Your Free Consultation</h1>
          <p>
            Connect with our Senior Overseas Education &amp; Migration Advisors in Ameerpet, Hyderabad or via private video session.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ gap: "48px", alignItems: "start" }}>
            <div className="widget-box">
              <span className="eyebrow">Priority Scheduling</span>
              <h2 style={{ fontSize: "1.85rem", marginBottom: "8px" }}>Request 1-on-1 Advisory Session</h2>
              <p style={{ color: "var(--text-muted)", marginBottom: "24px", fontSize: "0.94rem" }}>
                Fill out your academic preferences below. Our Ameerpet, Hyderabad desk responds within 2 business hours.
              </p>
              <ConsultationForm variant="contact" />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div className="card flagship-card">
                <span className="card-badge">Hyderabad Office</span>
                <h3>NexGen Consultants — Ameerpet</h3>
                <p>
                  4th Floor, 403, 7-168/1 Nagajyothi Residency, Dharam Karam Road, Ameerpet, Hyderabad, Telangana 500016
                </p>
                <div className="card-meta">
                  <span>Phone: +91 91601 61616</span>
                  <span>Phone: +91 89773 72777</span>
                  <span>Mon–Sat: 10 AM – 7 PM</span>
                </div>
              </div>

              <div className="card">
                <span className="card-badge">Direct Contact</span>
                <h3>Admissions &amp; Visa Desk</h3>
                <p>
                  Walk in for a free 1-on-1 profile evaluation, SOP/LOR review, or IELTS/PTE batch counselling at our Ameerpet centre.
                </p>
                <div className="card-meta">
                  <span>Call / WhatsApp: +91 91601 61616</span>
                  <span>Alternate: +91 89773 72777</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
