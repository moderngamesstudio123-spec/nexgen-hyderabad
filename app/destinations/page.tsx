import type { Metadata } from "next";
import Link from "next/link";
import DestinationsFilter from "@/components/DestinationsFilter";
import CostEstimator from "@/components/CostEstimator";

export const metadata: Metadata = {
  title: "Study Destinations | Australia, UK, USA, Canada Consultants",
  description:
    "Explore top study abroad destinations from Ameerpet, Hyderabad: Australia study consultants, UK 1-year Masters, MS in USA, Canada co-op & Germany tuition-free universities.",
  keywords: [
    "Australia study consultants in Hyderabad",
    "UK study consultants in Hyderabad",
    "Canada student visa consultants Hyderabad",
    "Germany education consultants in Hyderabad",
    "MS in USA consultants Hyderabad",
  ],
};

export default function DestinationsPage() {
  return (
    <>
      <section
        className="page-banner"
        style={{ "--banner-img": "url('/images/header-destinations.jpg')" } as React.CSSProperties}
      >
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Study Destinations</span>
          </div>
          <h1>Global Study Destinations</h1>
          <p>
            Comprehensive country guides, university tiers, post-study work rights, and annual cost estimators curated by NexGen&apos;s Hyderabad country specialists.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <DestinationsFilter />
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <div className="grid-2" style={{ alignItems: "center", gap: "48px" }}>
            <div>
              <span className="eyebrow">Financial Planning</span>
              <h2>Study &amp; Living Cost Estimator</h2>
              <p style={{ color: "var(--text-muted)", marginBottom: "20px" }}>
                Plan your overseas education budget in Indian Rupees (₹). Select your target country, degree level, and city tier to estimate annual tuition and living expenses before scholarships.
              </p>
              <Link href="/services" className="btn btn-outline">
                Explore Education Loan Support
              </Link>
            </div>
            <CostEstimator />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header centered">
            <span className="eyebrow">Side-by-Side Comparison</span>
            <h2>Quick Country Comparison Matrix</h2>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Destination</th>
                  <th>Master&apos;s Duration</th>
                  <th>Post-Study Work Visa</th>
                  <th>Part-Time Work Rights</th>
                  <th>Primary Intakes</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Australia</strong></td>
                  <td>1.5 – 2 Years</td>
                  <td>2 – 4 Years (Subclass 485)</td>
                  <td>48 hrs / fortnight</td>
                  <td>February &amp; July</td>
                </tr>
                <tr>
                  <td><strong>United Kingdom</strong></td>
                  <td>1 Year</td>
                  <td>2 Years (Graduate Route)</td>
                  <td>20 hrs / week</td>
                  <td>September &amp; January</td>
                </tr>
                <tr>
                  <td><strong>United States</strong></td>
                  <td>1.5 – 2 Years</td>
                  <td>12 – 36 Months (STEM OPT)</td>
                  <td>20 hrs / week (On-campus)</td>
                  <td>August (Fall) &amp; January</td>
                </tr>
                <tr>
                  <td><strong>Canada</strong></td>
                  <td>1 – 2 Years</td>
                  <td>Up to 3 Years (PGWP)</td>
                  <td>24 hrs / week</td>
                  <td>Sep, Jan &amp; May</td>
                </tr>
                <tr>
                  <td><strong>Germany</strong></td>
                  <td>2 Years</td>
                  <td>18 Months Job Seeker</td>
                  <td>140 full / 280 half days/yr</td>
                  <td>October &amp; April</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
