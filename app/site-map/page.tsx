import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sitemap | NexGen Education & Migration Consultants Hyderabad",
  description:
    "Complete HTML Sitemap for NexGen Education & Migration Consultants Hyderabad—navigate all pages including Countries, Services, Visas, Blog, Test Prep, About Us, Contact, and Policies.",
};

const groups = [
  {
    title: "Main Pages",
    links: [
      { label: "Home — Top Study Abroad Consultants in Hyderabad", href: "/" },
      { label: "Countries — UK, Australia, Canada, USA, Germany, Ireland & NZ", href: "/destinations" },
      { label: "Services — Shortlisting, SOP/LOR, Education Loans & Pre-Departure", href: "/services" },
      { label: "Visas — Student Visas & Post-Study Work Pathways", href: "/visas" },
      { label: "Blog — Study Abroad Guides & Hyderabad Rankings", href: "/blog" },
      { label: "Test Prep & Scholarships — IELTS, PTE, GRE & Merit Bursaries", href: "/test-prep" },
      { label: "About Us — Heritage & Verified Student Success Wall", href: "/about" },
      { label: "Contact Us — Ameerpet Office & Free Consultation", href: "/contact" },
    ],
  },
  {
    title: "Legal, Compliance & Search Indexing",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms, Conditions & Disclaimer", href: "/terms" },
      { label: "XML Sitemap (For Search Engines)", href: "/sitemap.xml" },
      { label: "Robots.txt", href: "/robots.txt" },
    ],
  },
];

export default function HtmlSitemapPage() {
  return (
    <>
      <section
        className="page-banner"
        style={{ "--banner-img": "url('/images/header-destinations.jpg')" } as React.CSSProperties}
      >
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Sitemap</span>
          </div>
          <h1>Website Sitemap</h1>
          <p>Quick index of every page, study destination guide, service, and policy on NexGen Consultants Hyderabad.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2">
            {groups.map((g) => (
              <div key={g.title} className="card">
                <span className="card-badge">Directory</span>
                <h2 style={{ fontSize: "1.6rem", marginBottom: "18px" }}>{g.title}</h2>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
                  {g.links.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} style={{ color: "var(--primary)", fontWeight: 500 }}>
                        &rarr; {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
