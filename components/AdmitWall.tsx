"use client";

import { useState } from "react";

const stories = [
  {
    cat: "australia",
    badge: "Australia • 25% Scholarship",
    name: "Rohan Deshmukh",
    admit: "Master of Data Science, University of Melbourne",
    quote: '"Subclass 500 visa approved in 11 days with NexGen\'s Genuine Student editorial review."',
  },
  {
    cat: "usa",
    badge: "USA • $12,000 Aid",
    name: "Sneha Kulkarni",
    admit: "MS Computer Science, Northeastern University",
    quote: '"Cleared F-1 visa in first attempt at Hyderabad Consulate after 3 mock interview rounds."',
  },
  {
    cat: "uk",
    badge: "UK • £5,000 Bursary",
    name: "Mohammed Farhan",
    admit: "MSc Business Analytics, University of Manchester",
    quote: '"Secured PTE 81 and full SBI education loan sanction through NexGen Ameerpet."',
  },
  {
    cat: "australia",
    badge: "Australia • 20% Bursary",
    name: "Ananya Rao",
    admit: "Master of Commerce, UNSW Sydney",
    quote: '"Seamless transition from Ameerpet counselling to Sydney campus accommodation."',
  },
  {
    cat: "canada",
    badge: "Canada • Co-op Admit",
    name: "Karthikeya Varma",
    admit: "MEng Electrical & Computer, University of Waterloo",
    quote: '"PAL, GIC, and Study Permit processed with zero delays for Fall intake."',
  },
  {
    cat: "uk",
    badge: "UK • Russell Group",
    name: "Divya Sharma",
    admit: "MSc Finance, University of Warwick",
    quote: '"Personalized SOP review helped me stand out despite a 6-month work gap."',
  },
];

export default function AdmitWall() {
  const [filter, setFilter] = useState("all");
  const visible = stories.filter((s) => filter === "all" || s.cat === filter);

  return (
    <>
      <div className="tabs" style={{ justifyContent: "center" }}>
        {[
          { key: "all", label: "All Admits" },
          { key: "australia", label: "Australia" },
          { key: "uk", label: "United Kingdom" },
          { key: "usa", label: "United States" },
          { key: "canada", label: "Canada" },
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

      <div className="grid-3">
        {visible.map((s) => (
          <article key={s.name} className="card">
            <span className="card-badge">{s.badge}</span>
            <h3>{s.name}</h3>
            <p>
              <strong>Admit:</strong> {s.admit}
            </p>
            <p style={{ marginTop: "8px" }}>{s.quote}</p>
          </article>
        ))}
      </div>
    </>
  );
}
