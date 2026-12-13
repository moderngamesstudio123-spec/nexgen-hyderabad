import Link from "next/link";
import ConsultationForm from "@/components/ConsultationForm";
import EligibilityFinder from "@/components/EligibilityFinder";
import FaqAccordion from "@/components/FaqAccordion";
import UniversityMarquee from "@/components/UniversityMarquee";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "NexGen Education & Migration Consultants",
    description:
      "Premier overseas education and Australia study abroad consultancy in Ameerpet, Hyderabad offering university admissions, SOP/LOR guidance, education loans, and student visa processing.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "4th Floor, 403, 7-168/1 Nagajyothi Residency, Dharam Karam Road, Ameerpet",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      postalCode: "500016",
      addressCountry: "IN",
    },
    telephone: "+91-91601-61616",
    areaServed: ["Hyderabad", "Secunderabad", "Telangana", "Australia", "UK", "USA", "Canada", "Germany"],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Hyderabad&apos;s Premier Overseas Education Advisory</span>
            <h1>
              Your Global Future, <em>Crafted with Precision</em>
            </h1>
            <p className="hero-lead">
              Your Journey Starts Here. NexGen Education &amp; Migration Consultants connects Hyderabad students with top universities across the UK, Australia, Canada, USA, Germany, Ireland &amp; New Zealand—with end-to-end admissions, scholarships, and visa guidance.
            </p>
            <div className="hero-actions">
              <Link href="/contact" className="btn btn-gold">
                Book Free Consultation
              </Link>
              <Link href="/destinations" className="btn btn-outline-light">
                Explore Destinations
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <strong>98%</strong>
                <span>Student Visa Success</span>
              </div>
              <div className="stat-item">
                <strong>750+</strong>
                <span>Partner Universities</span>
              </div>
              <div className="stat-item">
                <strong>₹4.5Cr+</strong>
                <span>Scholarships Secured</span>
              </div>
              <div className="stat-item">
                <strong>1,200+</strong>
                <span>Hyderabad Alumni</span>
              </div>
            </div>
          </div>

          <div className="hero-card">
            <h3>Free 1-on-1 Profile Evaluation</h3>
            <p>Speak with our certified Global Education Advisors at Ameerpet, Hyderabad for UK, Australia, Canada, USA &amp; Germany admissions.</p>
            <ConsultationForm variant="hero" />
          </div>
        </div>
      </section>

      {/* Trust Strip Marquee */}
      <UniversityMarquee />

      {/* Top Destinations */}
      <section className="section">
        <div className="container">
          <div className="section-header centered">
            <span className="eyebrow">Global Pathways</span>
            <h2>Premier Study Abroad Destinations</h2>
            <p>
              Tailored admission strategies, Genuine Student (GS) visa guidance, and direct university fee waivers from Hyderabad&apos;s most trusted overseas education consultants.
            </p>
          </div>

          <div className="grid-3">
            <article className="card flagship-card">
              <img src="/images/dest-australia.jpg" alt="Study in Australia" className="card-media" />
              <span className="card-badge">Flagship Destination</span>
              <h3>Study in Australia</h3>
              <p>
                Direct pathways to Group of Eight universities (Melbourne, Sydney, UNSW, UQ, Monash) with up to 4 years post-study work rights and MARA-aligned guidance.
              </p>
              <div className="card-meta" style={{ justifyContent: "space-between", alignItems: "center" }}>
                <span>Intakes: Feb &amp; Jul &bull; PSW: 2–4 Yrs</span>
                <Link href="/destinations/australia" style={{ color: "var(--secondary-hover)", fontWeight: 700 }}>
                  Read More &rarr;
                </Link>
              </div>
            </article>

            <article className="card">
              <img src="/images/dest-global.jpg" alt="Study in United Kingdom" className="card-media" />
              <span className="card-badge">1-Year Masters</span>
              <h3>Study in United Kingdom</h3>
              <p>
                Fast-track your career with 1-year Master&apos;s degrees at Russell Group institutions, automatic international bursaries, and the 2-year Graduate Route visa.
              </p>
              <div className="card-meta" style={{ justifyContent: "space-between", alignItems: "center" }}>
                <span>Intakes: Sep &amp; Jan &bull; PSW: 2 Yrs</span>
                <Link href="/destinations/uk" style={{ color: "var(--secondary-hover)", fontWeight: 700 }}>
                  Read More &rarr;
                </Link>
              </div>
            </article>

            <article className="card">
              <img src="/images/hero-banner.jpg" alt="Study in United States" className="card-media" />
              <span className="card-badge">STEM &amp; Research</span>
              <h3>Study in United States</h3>
              <p>
                Expert shortlisting for Top 100 US STEM MS &amp; MBA programs, GRE/GMAT strategy, Graduate Assistantships, and 3-round mock F-1 visa interviews.
              </p>
              <div className="card-meta" style={{ justifyContent: "space-between", alignItems: "center" }}>
                <span>Fall &amp; Spring &bull; STEM OPT: 36 Mos</span>
                <Link href="/destinations/usa" style={{ color: "var(--secondary-hover)", fontWeight: 700 }}>
                  Read More &rarr;
                </Link>
              </div>
            </article>

            <article className="card">
              <img src="/images/dest-canada.jpg" alt="Study in Canada" className="card-media" />
              <span className="card-badge">Co-op &amp; PR</span>
              <h3>Study in Canada</h3>
              <p>
                High-ROI co-op degrees across U15 universities and top DLIs in Toronto, Vancouver, and Montreal with Provincial Attestation Letter (PAL) support.
              </p>
              <div className="card-meta" style={{ justifyContent: "space-between", alignItems: "center" }}>
                <span>Sep, Jan &amp; May &bull; PGWP: 3 Yrs</span>
                <Link href="/destinations/canada" style={{ color: "var(--secondary-hover)", fontWeight: 700 }}>
                  Read More &rarr;
                </Link>
              </div>
            </article>

            <article className="card">
              <img src="/images/dest-germany.jpg" alt="Study in Germany" className="card-media" />
              <span className="card-badge">Zero / Low Tuition</span>
              <h3>Study in Germany</h3>
              <p>
                Access TU9 public engineering and management universities with minimal semester fees, APS certificate assistance, and 18-month job-seeker permits.
              </p>
              <div className="card-meta" style={{ justifyContent: "space-between", alignItems: "center" }}>
                <span>Winter &amp; Summer &bull; €0–€1,500</span>
                <Link href="/destinations/germany" style={{ color: "var(--secondary-hover)", fontWeight: 700 }}>
                  Read More &rarr;
                </Link>
              </div>
            </article>

            <article className="card">
              <img src="/images/dest-ireland.jpg" alt="Study in Ireland" className="card-media" />
              <span className="card-badge">EU Tech Hub</span>
              <h3>Study in Ireland</h3>
              <p>
                Europe&apos;s Silicon Valley for Data Science, Pharma, and FinTech graduates with 2-year Stay Back options and strong global employer ties.
              </p>
              <div className="card-meta" style={{ justifyContent: "space-between", alignItems: "center" }}>
                <span>Sep &amp; Jan &bull; PSW: 2 Yrs</span>
                <Link href="/destinations/ireland" style={{ color: "var(--secondary-hover)", fontWeight: 700 }}>
                  Read More &rarr;
                </Link>
              </div>
            </article>
          </div>

          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <Link href="/destinations" className="btn btn-navy">
              Compare All Destinations &amp; Costs
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Eligibility Finder */}
      <section className="section section-surface">
        <div className="container">
          <div className="grid-2" style={{ alignItems: "center", gap: "48px" }}>
            <div>
              <img
                src="/images/header-services.jpg"
                alt="NexGen Hyderabad 1-on-1 Profile Evaluation"
                className="feature-photo"
                style={{ marginBottom: "24px" }}
              />
              <span className="eyebrow">Smart Profile Matcher</span>
              <h2>Check Your University &amp; Scholarship Eligibility</h2>
              <p style={{ color: "var(--text-muted)", marginBottom: "24px" }}>
                Enter your current percentage/CGPA and preferred destination to receive an instant tier &amp; scholarship outlook from NexGen&apos;s Hyderabad advisory framework.
              </p>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px", color: "var(--primary)", fontWeight: 500 }}>
                <li>✓ Direct application fee waivers at 300+ partner universities</li>
                <li>✓ Dedicated SOP, LOR &amp; Genuine Student (GS) editorial desk</li>
                <li>✓ Unsecured &amp; secured education loan tie-ups (SBI, HDFC Credila, Axis)</li>
              </ul>
            </div>
            <EligibilityFinder />
          </div>
        </div>
      </section>

      {/* 6-Step Lifecycle */}
      <section className="section">
        <div className="container">
          <div className="section-header centered">
            <span className="eyebrow">The NexGen Methodology</span>
            <h2>End-to-End Overseas Education Lifecycle</h2>
            <p>
              From your first free counselling session at Ameerpet, Hyderabad to landing at Sydney, London, or New York airports, every milestone is managed by a dedicated specialist.
            </p>
          </div>
          <div className="grid-3">
            {[
              { num: "01", title: "Profile Evaluation & Shortlisting", desc: "1-on-1 assessment of your academics, budget, backlogs, and career ROI to curate a balanced university list." },
              { num: "02", title: "IELTS, PTE & GRE Coaching", desc: "Small-batch classroom and online training at our Ameerpet, Hyderabad centre with full-length computer-delivered mock tests." },
              { num: "03", title: "SOP, LOR & Resume Crafting", desc: "Bespoke editorial review of Statements of Purpose, academic Letters of Recommendation, and Australian Genuine Student statements." },
              { num: "04", title: "Scholarships & Education Loans", desc: "Maximize merit bursaries and fast-track education loan sanctions with nationalized banks and NBFCs." },
              { num: "05", title: "Visa Filing & Mock Interviews", desc: "Zero-error financial documentation, Subclass 500 / F-1 / UKVI filing, and intensive mock visa interview drills." },
              { num: "06", title: "Pre-Departure & Accommodation", desc: "Verified student housing, forex cards, OSHC health cover, flight discounts, and alumni networking before you fly." },
            ].map((s) => (
              <div key={s.num} className="card step-card">
                <div className="step-num">{s.num}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section section-navy">
        <div className="container">
          <div className="section-header centered">
            <span className="eyebrow">Verified Hyderabad Success</span>
            <h2>Stories from Our Global Scholars</h2>
            <p>Trusted by thousands of students across Ameerpet, Hyderabad, and Telangana.</p>
          </div>
          <div className="grid-3">
            <article className="card quote-card" style={{ background: "rgba(255,255,255,0.06)", borderColor: "rgba(196,154,85,0.28)", color: "#fff" }}>
              <p className="quote-text" style={{ color: "rgba(255,255,255,0.9)" }}>
                &ldquo;NexGen&apos;s Australia desk in Ameerpet, Hyderabad handled my University of Melbourne Master of Data Science admit and secured a 25% scholarship. My Subclass 500 visa was approved in just 11 days.&rdquo;
              </p>
              <div className="quote-author">
                <strong style={{ color: "#fff" }}>Rohan Deshmukh</strong>
                <span style={{ color: "var(--secondary)" }}>University of Melbourne • Australia</span>
              </div>
            </article>
            <article className="card quote-card" style={{ background: "rgba(255,255,255,0.06)", borderColor: "rgba(196,154,85,0.28)", color: "#fff" }}>
              <p className="quote-text" style={{ color: "rgba(255,255,255,0.9)" }}>
                &ldquo;Unlike crowded agencies, my counselor at NexGen Ameerpet reviewed my SOP four times and ran 3 mock F-1 interviews. I received admits from ASU and Northeastern with a $12,000 scholarship.&rdquo;
              </p>
              <div className="quote-author">
                <strong style={{ color: "#fff" }}>Sneha Kulkarni</strong>
                <span style={{ color: "var(--secondary)" }}>Northeastern University • USA</span>
              </div>
            </article>
            <article className="card quote-card" style={{ background: "rgba(255,255,255,0.06)", borderColor: "rgba(196,154,85,0.28)", color: "#fff" }}>
              <p className="quote-text" style={{ color: "rgba(255,255,255,0.9)" }}>
                &ldquo;From PTE 79+ coaching to my UKVI CAS and education loan sanction from SBI, NexGen made my journey to the University of Manchester completely stress-free.&rdquo;
              </p>
              <div className="quote-author">
                <strong style={{ color: "#fff" }}>Mohammed Farhan</strong>
                <span style={{ color: "var(--secondary)" }}>University of Manchester • UK</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container">
          <div className="section-header centered">
            <span className="eyebrow">Frequently Asked Questions</span>
            <h2>Study Abroad Guidance for Hyderabad Students</h2>
          </div>
          <FaqAccordion />
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section-sm">
        <div className="container">
          <div className="cta-banner">
            <div>
              <h2>Ready to Begin Your Global Education Journey?</h2>
              <p>Visit our Ameerpet, Hyderabad office—or schedule a private video consultation for UK, Australia, Canada, USA, Germany &amp; global admissions.</p>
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
