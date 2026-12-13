import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { countriesData, getCountryBySlug } from "@/lib/countriesData";

export function generateStaticParams() {
  return countriesData.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const country = getCountryBySlug(slug);
  if (!country) return {};

  return {
    title: country.seoTitle,
    description: country.seoDescription,
    keywords: country.seoKeywords,
    openGraph: {
      title: country.seoTitle,
      description: country.seoDescription,
      type: "article",
    },
  };
}

export default async function CountryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const country = getCountryBySlug(slug);
  if (!country) notFound();

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: country.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Country Banner */}
      <section
        className="page-banner"
        style={{ "--banner-img": `url('${country.image}')` } as React.CSSProperties}
      >
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link> <span>/</span>{" "}
            <Link href="/destinations">Countries</Link> <span>/</span>{" "}
            <span>{country.name}</span>
          </div>
          <span className="eyebrow">{country.badge}</span>
          <h1>{country.heroHeadline}</h1>
          <p>{country.heroSummary}</p>
          <div style={{ marginTop: "24px", display: "flex", gap: "14px", flexWrap: "wrap" }}>
            <Link href="/contact" className="btn btn-gold">
              Book Free {country.name} Consultation
            </Link>
            <Link href="/visas" className="btn btn-outline-light">
              View Visa Checklist
            </Link>
          </div>
        </div>
      </section>

      {/* Key Facts Grid */}
      <section className="section-sm section-surface">
        <div className="container">
          <div className="grid-3">
            {country.facts.map((fact) => (
              <div key={fact.label} className="card" style={{ padding: "22px" }}>
                <span className="card-badge" style={{ marginBottom: "8px" }}>
                  {fact.label}
                </span>
                <h3 style={{ fontSize: "1.2rem", marginBottom: 0 }}>{fact.value}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Study & Top Universities */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ gap: "40px", alignItems: "start" }}>
            <div className="card">
              <span className="card-badge">Key Advantages</span>
              <h2>Why Study in {country.name}?</h2>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px", marginTop: "14px" }}>
                {country.whyStudy.map((point) => (
                  <li key={point} style={{ color: "var(--text-primary)" }}>
                    ✓ {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="card">
              <span className="card-badge">Partner Institutions</span>
              <h2>Top Universities in {country.name}</h2>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px", marginTop: "14px" }}>
                {country.topUniversities.map((uni) => (
                  <li key={uni} style={{ color: "var(--primary)", fontWeight: 500 }}>
                    &bull; {uni}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Courses, Requirements & Scholarships */}
      <section className="section section-surface">
        <div className="container">
          <div className="grid-3">
            <div className="card">
              <span className="card-badge">In-Demand Degrees</span>
              <h3>Popular Courses</h3>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px", marginTop: "10px" }}>
                {country.popularCourses.map((c) => (
                  <li key={c}>&bull; {c}</li>
                ))}
              </ul>
            </div>

            <div className="card">
              <span className="card-badge">Admissions</span>
              <h3>Entry Requirements</h3>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px", marginTop: "10px" }}>
                {country.requirements.map((r) => (
                  <li key={r}>✓ {r}</li>
                ))}
              </ul>
            </div>

            <div className="card">
              <span className="card-badge">Financial Aid</span>
              <h3>Scholarships &amp; Funding</h3>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px", marginTop: "10px" }}>
                {country.scholarships.map((s) => (
                  <li key={s}>★ {s}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Visa & FAQs */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ gap: "40px", alignItems: "start" }}>
            <div className="result-panel">
              <span className="card-badge">NexGen Visa Desk</span>
              <h3>{country.name} Student Visa Process</h3>
              <p style={{ marginTop: "10px", color: "var(--text-primary)" }}>{country.visaInfo}</p>
              <div style={{ marginTop: "18px" }}>
                <Link href="/visas" style={{ color: "var(--secondary-hover)", fontWeight: 700 }}>
                  Explore Full Visa Checklist &rarr;
                </Link>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {country.faqs.map((faq) => (
                <div key={faq.q} className="card" style={{ padding: "24px" }}>
                  <h4 style={{ fontSize: "1.08rem", marginBottom: "8px" }}>{faq.q}</h4>
                  <p style={{ margin: 0 }}>{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-sm">
        <div className="container">
          <div className="cta-banner">
            <div>
              <h2>Plan Your {country.name} Admission with NexGen Ameerpet</h2>
              <p>
                Get free university shortlisting, SOP/LOR review, scholarship assessment, and visa guidance at our Dharam Karam Road, Ameerpet office.
              </p>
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
