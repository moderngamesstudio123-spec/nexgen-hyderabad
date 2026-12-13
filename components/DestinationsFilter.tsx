"use client";

import Link from "next/link";
import { useState } from "react";

const destinations = [
  {
    id: "australia",
    slug: "australia",
    badge: "Flagship • High PR Demand",
    title: "Australia",
    desc: "Home to 7 of the world's top 100 universities. NexGen's Ameerpet advisory desk specializes in Group of Eight admissions, Genuine Student (GS) statements, and Subclass 500 visas.",
    meta: ["Top Unis: Melbourne, Sydney, UNSW, UQ, Monash", "PSW: 2–4 Years", "Intakes: Feb & Jul"],
    image: "/images/dest-australia.jpg",
    alt: "Study in Australia - Sydney Harbour and Sandstone Campus",
    flagship: true,
  },
  {
    id: "uk",
    slug: "uk",
    badge: "1-Year Master's",
    title: "United Kingdom",
    desc: "Save a full year of tuition and living costs with globally recognized 1-year Master's degrees across London, Manchester, Edinburgh, and Warwick—plus 2-year Graduate Route stay-back.",
    meta: ["Top Unis: Manchester, Leeds, Warwick, Bristol", "PSW: 2 Years", "Intakes: Sep & Jan"],
    image: "/images/dest-global.jpg",
    alt: "Study in United Kingdom - Historic University Quad",
    flagship: false,
  },
  {
    id: "usa",
    slug: "usa",
    badge: "STEM & Innovation",
    title: "United States",
    desc: "Unmatched research funding, flexible interdisciplinary curricula, and 36 months of STEM OPT work authorization. Full GRE, SOP, and F-1 mock interview support from Hyderabad.",
    meta: ["Top Unis: ASU, Northeastern, UTD, NYU, Purdue", "OPT: Up to 36 Months", "Intakes: Fall & Spring"],
    image: "/images/hero-banner.jpg",
    alt: "Study in United States - Top STEM Universities",
    flagship: false,
  },
  {
    id: "canada",
    slug: "canada",
    badge: "Co-op & PGWP",
    title: "Canada",
    desc: "Paid industry co-op placements, transparent immigration pathways, and globally respected degrees across U15 universities and top Ontario/BC institutions.",
    meta: ["Top Unis: Toronto, UBC, Waterloo, Dalhousie", "PGWP: Up to 3 Years", "Intakes: Sep, Jan & May"],
    image: "/images/dest-canada.jpg",
    alt: "Study in Canada - Top Universities",
    flagship: false,
  },
  {
    id: "europe",
    slug: "germany",
    badge: "Tuition-Free Public Unis",
    title: "Germany",
    desc: "World-class engineering, automotive, AI, and management programs at TU9 public universities with zero or minimal tuition fees and APS certification guidance.",
    meta: ["Top Unis: TU Munich, RWTH Aachen, TU Berlin", "Job Seeker: 18 Months", "Intakes: Winter & Summer"],
    image: "/images/dest-germany.jpg",
    alt: "Study in Germany - TU9 Universities",
    flagship: false,
  },
  {
    id: "europe-ireland",
    slug: "ireland",
    category: "europe",
    badge: "European Tech Hub",
    title: "Ireland",
    desc: "Headquarters to Google, Meta, Apple, and Pfizer in Europe. 1-year Master's degrees in Data Analytics, Cloud, and Pharma with a 2-year Stay Back visa.",
    meta: ["Top Unis: Trinity College Dublin, UCD, UCC", "PSW: 2 Years", "Intakes: Sep & Jan"],
    image: "/images/dest-ireland.jpg",
    alt: "Study in Ireland - Trinity College Campus",
    flagship: false,
  },
  {
    id: "other-nz",
    slug: "new-zealand",
    category: "other",
    badge: "Global & High-ROI",
    title: "New Zealand & Europe",
    desc: "All 8 New Zealand universities rank in the global top 3% with up to 3-year Post-Study Work visas, alongside English-taught programs across France, Netherlands, and Dubai.",
    meta: ["Top Unis: Auckland, Otago, ESSEC, TU Delft", "PSW: Up to 3 Years", "Intakes: Feb, Jul & Sep"],
    image: "/images/dest-nz.jpg",
    alt: "Study in New Zealand - Auckland University Campus",
    flagship: false,
  },
];

export default function DestinationsFilter() {
  const [filter, setFilter] = useState("all");

  const visible = destinations.filter((d) => {
    const cat = d.category || d.id;
    return filter === "all" || cat === filter;
  });

  return (
    <>
      <div className="tabs">
        {[
          { key: "all", label: "All Countries" },
          { key: "uk", label: "United Kingdom" },
          { key: "australia", label: "Australia" },
          { key: "canada", label: "Canada" },
          { key: "usa", label: "United States" },
          { key: "europe", label: "Germany & Ireland" },
          { key: "other", label: "New Zealand & More" },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`tab-btn${filter === tab.key ? " active" : ""}`}
            onClick={() => setFilter(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid-2">
        {visible.map((d) => (
          <article key={d.title} className={`card${d.flagship ? " flagship-card" : ""}`}>
            {d.image && <img src={d.image} alt={d.alt} className="card-media" />}
            <span className="card-badge">{d.badge}</span>
            <h3>{d.title}</h3>
            <p>{d.desc}</p>
            <div className="card-meta" style={{ justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                {d.meta.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
              <Link
                href={`/destinations/${d.slug}`}
                style={{ color: "var(--secondary-hover)", fontWeight: 700, whiteSpace: "nowrap" }}
              >
                Read More &rarr;
              </Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
