import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Study Abroad Blog & Hyderabad Guides | Scholarships, Visas & Rankings",
  description:
    "Read expert study abroad guides from NexGen Consultants Hyderabad: how to choose top overseas education consultants, UK vs Australia vs Canada, education loans, and IELTS vs PTE.",
  keywords: [
    "study abroad blog Hyderabad",
    "how to choose best study abroad consultant in Hyderabad",
    "process to study abroad from Hyderabad step by step",
    "study in UK vs Australia vs Canada for Indian students",
    "education loan for study abroad Hyderabad guide",
  ],
};

const posts = [
  {
    badge: "Hyderabad Guide • 2026",
    title: "How to Choose the Top Study Abroad Consultant in Hyderabad",
    excerpt:
      "What separates genuine university-partnered advisors from crowded agencies—checklists for visa success rates, zero processing fees, SOP quality, and post-landing support.",
    image: "/images/header-services.jpg",
    readTime: "5 Min Read",
    cta: "/contact",
  },
  {
    badge: "Country Comparison",
    title: "UK vs Australia vs Canada vs USA: Best ROI for Indian Students",
    excerpt:
      "Compare 1-year UK Master's vs 2-year Australian degrees, STEM OPT in the US, tuition-free Germany, and post-study work rights before locking your intake.",
    image: "/images/header-destinations.jpg",
    readTime: "7 Min Read",
    cta: "/destinations",
  },
  {
    badge: "Visa & Migration",
    title: "Step-by-Step Student Visa Guide: Subclass 500, UKVI & F-1",
    excerpt:
      "Avoid common financial & Genuine Student (GS) rejections with our Ameerpet visa team's exact documentation and mock interview framework.",
    image: "/images/dest-australia.jpg",
    readTime: "6 Min Read",
    cta: "/visas",
  },
  {
    badge: "Test Prep Strategy",
    title: "IELTS vs PTE Academic: Which Test Scores Faster for Australia & UK?",
    excerpt:
      "Understand AI scoring in PTE vs human examiners in IELTS, band requirements for Group of Eight & Russell Group universities, and 4-week prep plans.",
    image: "/images/test-prep-lounge.jpg",
    readTime: "4 Min Read",
    cta: "/test-prep",
  },
  {
    badge: "Scholarships & Loans",
    title: "Education Loans & 50% Merit Scholarships from Hyderabad Banks",
    excerpt:
      "How to combine university bursaries with collateral & non-collateral loans from SBI, HDFC Credila, and Axis Bank for hassle-free funding.",
    image: "/images/dest-global.jpg",
    readTime: "6 Min Read",
    cta: "/services",
  },
  {
    badge: "Europe & Germany",
    title: "Studying in Germany & Ireland: Low-Tuition Tech & Engineering Hubs",
    excerpt:
      "APS certificate timelines, TU9 public university applications, and 18–24 month European post-study work visas explained for Telangana graduates.",
    image: "/images/dest-germany.jpg",
    readTime: "5 Min Read",
    cta: "/destinations",
  },
];

export default function BlogPage() {
  return (
    <>
      <section
        className="page-banner"
        style={{ "--banner-img": "url('/images/header-destinations.jpg')" } as React.CSSProperties}
      >
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Blog</span>
          </div>
          <h1>Study Abroad Insights &amp; Guides</h1>
          <p>
            Research-backed articles, visa updates, scholarship alerts, and country comparisons written by NexGen&apos;s Ameerpet advisory team to help you make confident decisions.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-3">
            {posts.map((post) => (
              <article key={post.title} className="card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <img src={post.image} alt={post.title} className="card-media" />
                  <span className="card-badge">{post.badge}</span>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                </div>
                <div className="card-meta" style={{ justifyContent: "space-between", alignItems: "center" }}>
                  <span>{post.readTime}</span>
                  <Link href={post.cta} style={{ color: "var(--secondary-hover)", fontWeight: 700 }}>
                    Explore Guide &rarr;
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
