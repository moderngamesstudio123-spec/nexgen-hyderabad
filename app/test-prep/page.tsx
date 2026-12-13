import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "IELTS, PTE, GRE Coaching & Scholarships",
  description:
    "Top IELTS coaching, PTE Academic, GRE & GMAT prep in Ameerpet, Hyderabad alongside study abroad scholarship assistance up to 50% tuition waiver for Australia, UK, USA & Canada.",
  keywords: [
    "IELTS coaching and study abroad consultancy Hyderabad",
    "PTE coaching Hyderabad",
    "top consultants for scholarship assistance in Hyderabad",
    "study abroad scholarships for Indian students",
  ],
};

export default function TestPrepPage() {
  return (
    <>
      <section
        className="page-banner"
        style={{ "--banner-img": "url('/images/test-prep-lounge.jpg')" } as React.CSSProperties}
      >
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Test Prep &amp; Scholarships</span>
          </div>
          <h1>Test Preparation &amp; Merit Scholarships</h1>
          <p>
            Achieve Band 7.5+ in IELTS, 79+ in PTE, and 320+ in GRE with Hyderabad&apos;s certified trainers—and unlock global scholarships worth up to 50% tuition.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header centered">
            <span className="eyebrow">Academic Coaching</span>
            <h2>IELTS, PTE, GRE &amp; GMAT Batches in Hyderabad</h2>
            <p>Available in classroom mode at our Ameerpet, Hyderabad centre, plus live interactive online cohorts.</p>
          </div>

          <div className="grid-3">
            <article className="card flagship-card">
              <img
                src="/images/test-prep-lounge.jpg"
                alt="NexGen Hyderabad IELTS and PTE Coaching Studio"
                className="card-media"
              />
              <span className="card-badge">Most Popular</span>
              <h3>IELTS Academic &amp; GT</h3>
              <p>
                6-week intensive training with daily speaking interviews, writing task evaluations, and 15 full-length computer-delivered mock tests.
              </p>
              <div className="card-meta">
                <span>Target: Band 7.0 – 8.5</span>
                <span>Morning / Evening / Weekend</span>
              </div>
            </article>

            <article className="card">
              <img
                src="/images/header-services.jpg"
                alt="PTE Academic Coaching Studio"
                className="card-media"
              />
              <span className="card-badge">Australia Favorite</span>
              <h3>PTE Academic</h3>
              <p>
                AI-scored lab practice simulating real Pearson testing environments, focused on fluency, pronunciation, and high-weightage modules.
              </p>
              <div className="card-meta">
                <span>Target: 65 – 85+ Score</span>
                <span>4-Week Fast Track</span>
              </div>
            </article>

            <article className="card">
              <img
                src="/images/dest-global.jpg"
                alt="GRE and GMAT Focus Preparation"
                className="card-media"
              />
              <span className="card-badge">USA &amp; Top MBA</span>
              <h3>GRE &amp; GMAT Focus</h3>
              <p>
                Quant mastery, verbal reasoning strategies, and adaptive mock analytics designed for Top 50 US STEM MS and global MBA admits.
              </p>
              <div className="card-meta">
                <span>Target: GRE 320+ / GMAT 685+</span>
                <span>Small Batches (Max 12)</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <div className="section-header centered">
            <span className="eyebrow">Financial Aid &amp; Bursaries</span>
            <h2>Top Scholarships for Hyderabad Students</h2>
            <p>Our scholarship desk has helped students secure over ₹4.5 Crore in tuition fee waivers and government awards.</p>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Scholarship Program</th>
                  <th>Country</th>
                  <th>Award Value</th>
                  <th>Eligibility Snapshot</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Australia Awards &amp; Destination Australia</strong></td>
                  <td>Australia</td>
                  <td>Up to 100% / AUD 15,000 per year</td>
                  <td>Strong academics + regional/priority study areas</td>
                </tr>
                <tr>
                  <td><strong>Group of Eight Merit Bursaries</strong></td>
                  <td>Australia</td>
                  <td>20% – 50% Tuition Fee Waiver</td>
                  <td>75%+ Bachelor&apos;s score &amp; early application</td>
                </tr>
                <tr>
                  <td><strong>GREAT &amp; Chevening Scholarships</strong></td>
                  <td>United Kingdom</td>
                  <td>£10,000 – Full Tuition + Stipend</td>
                  <td>Leadership profile &amp; conditional/unconditional offer</td>
                </tr>
                <tr>
                  <td><strong>Graduate Assistantships &amp; STEM Merit</strong></td>
                  <td>United States</td>
                  <td>$5,000 – $25,000 + Tuition Remission</td>
                  <td>GRE 315+, strong SOP &amp; research projects</td>
                </tr>
                <tr>
                  <td><strong>DAAD &amp; Deutschlandstipendium</strong></td>
                  <td>Germany</td>
                  <td>€300 – €934 / month</td>
                  <td>High academic merit &amp; public uni admit</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={{ textAlign: "center", marginTop: "36px" }}>
            <Link href="/contact" className="btn btn-gold">
              Book Free Scholarship Assessment
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
