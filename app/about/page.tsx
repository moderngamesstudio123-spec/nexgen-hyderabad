import type { Metadata } from "next";
import Link from "next/link";
import AdmitWall from "@/components/AdmitWall";

export const metadata: Metadata = {
  title: "About NexGen Consultants & Student Success Stories",
  description:
    "Learn about NexGen Education & Migration Consultants in Ameerpet, Hyderabad—certified overseas education advisors with 1,200+ global alumni and a 98% student visa approval rate.",
  keywords: [
    "best overseas education consultancy near me",
    "trusted study abroad consultants Hyderabad",
    "NexGen Education and Migration Consultants Hyderabad",
    "student visa success stories Hyderabad",
  ],
};

export default function AboutPage() {
  return (
    <>
      <section
        className="page-banner"
        style={{ "--banner-img": "url('/images/hero-banner.jpg')" } as React.CSSProperties}
      >
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>About &amp; Success Stories</span>
          </div>
          <h1>About NexGen Consultants</h1>
          <p>
            Built on integrity, bespoke mentorship, and deep Australian &amp; global university alliances—setting the gold standard for overseas education in Hyderabad.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ gap: "48px", alignItems: "center" }}>
            <div>
              <img
                src="/images/header-services.jpg"
                alt="NexGen Consultants Ameerpet Advisory"
                className="feature-photo"
                style={{ marginBottom: "22px" }}
              />
              <span className="eyebrow">Our Heritage</span>
              <h2>Boutique Precision Meets Global Reach</h2>
              <p style={{ color: "var(--text-muted)", marginBottom: "16px" }}>
                Too many students in Hyderabad are treated like application numbers in crowded agencies. NexGen Education &amp; Migration Consultants was founded to deliver a refined, corporate-grade advisory experience at our Ameerpet, Hyderabad centre.
              </p>
              <p style={{ color: "var(--text-muted)" }}>
                Every student is paired with a certified country specialist who oversees your journey from shortlisting to airport arrival.
              </p>
            </div>
            <div className="grid-2" style={{ gap: "18px" }}>
              <div className="card">
                <h3 style={{ color: "var(--secondary)", fontSize: "2rem" }}>1,200+</h3>
                <p>Students placed across Australia, UK, USA, Canada &amp; Europe</p>
              </div>
              <div className="card">
                <h3 style={{ color: "var(--secondary)", fontSize: "2rem" }}>98%</h3>
                <p>Verified student visa approval rate over the last 5 years</p>
              </div>
              <div className="card">
                <h3 style={{ color: "var(--secondary)", fontSize: "2rem" }}>₹4.5Cr+</h3>
                <p>Merit scholarships &amp; bursaries unlocked for Telangana students</p>
              </div>
              <div className="card">
                <h3 style={{ color: "var(--secondary)", fontSize: "2rem" }}>Ameerpet</h3>
                <p>Dharam Karam Road, Hyderabad — Central Counselling Hub</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <div className="section-header centered">
            <span className="eyebrow">Recent Admits &amp; Visas</span>
            <h2>Verified Student Success Wall</h2>
            <p>Filter recent university admits and visa approvals achieved by our Hyderabad students.</p>
          </div>
          <AdmitWall />
        </div>
      </section>
    </>
  );
}
