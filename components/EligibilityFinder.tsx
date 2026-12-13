"use client";

import { FormEvent, useState } from "react";

type MatchResult = {
  country: string;
  tier: string;
  psw: string;
  scholarship: string;
  testNote: string;
};

export default function EligibilityFinder() {
  const [country, setCountry] = useState("Australia");
  const [gpa, setGpa] = useState(76);
  const [test, setTest] = useState("ielts");
  const [result, setResult] = useState<MatchResult | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const map: Record<string, { tier: string; psw: string; scholarship: string }> = {
      Australia: {
        tier:
          gpa >= 70
            ? "Group of Eight (Melbourne, Sydney, UNSW, UQ)"
            : "Top Australian Tech & Regional Universities (UTS, RMIT, Deakin)",
        psw: "2–4 Years Post-Study Work Rights (Subclass 485)",
        scholarship:
          gpa >= 75
            ? "Up to 25%–50% Merit Scholarship Eligible"
            : "Up to 15%–20% Early-Bird Bursary Eligible",
      },
      UK: {
        tier:
          gpa >= 68
            ? "Russell Group Universities (Manchester, Leeds, Warwick)"
            : "Top Modern UK Universities (Coventry, Hertfordshire, UWE)",
        psw: "2 Years Graduate Route Visa",
        scholarship:
          gpa >= 75
            ? "GREAT / Chevening & £4,000–£8,000 Merit Bursaries"
            : "£2,000–£4,000 Automatic International Bursaries",
      },
      USA: {
        tier:
          gpa >= 75
            ? "Top 50 STEM-Designated US Universities"
            : "Top 100–150 Accredited US Public Universities",
        psw: "Up to 36 Months OPT (STEM Extension)",
        scholarship:
          gpa >= 80
            ? "Graduate Assistantships & $10,000+ Merit Aid"
            : "$3,000–$7,500 Departmental Scholarships",
      },
      Canada: {
        tier:
          gpa >= 72
            ? "U15 Research Universities & Top Co-op Programs"
            : "Designated Learning Institutions (DLIs) with PGWP",
        psw: "Up to 3 Years Post-Graduation Work Permit (PGWP)",
        scholarship:
          gpa >= 78
            ? "Entrance Scholarships ($5,000–$12,000 CAD)"
            : "Co-op Paid Work Terms Available",
      },
      Germany: {
        tier:
          gpa >= 75
            ? "TU9 & Public Tuition-Free Universities"
            : "Applied Sciences (FH) & English-Taught Programs",
        psw: "18 Months Job Seeker Residence Permit",
        scholarship: "DAAD & Zero/Low Tuition (€0–€1,500/semester)",
      },
    };

    const data = map[country] || map.Australia;
    const testNote =
      test === "none"
        ? "We recommend our 6-week Fast-Track IELTS/PTE batch at our Ameerpet, Hyderabad centre."
        : `Your ${test.toUpperCase()} readiness puts you ahead for upcoming intakes.`;

    setResult({ country, ...data, testNote });
  };

  return (
    <div className="widget-box">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="eligCountry">Preferred Study Destination</label>
          <select
            id="eligCountry"
            className="form-control"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
          >
            <option value="Australia">Australia</option>
            <option value="UK">United Kingdom</option>
            <option value="USA">United States</option>
            <option value="Canada">Canada</option>
            <option value="Germany">Germany</option>
          </select>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="eligGpa">Academic Score (%)</label>
            <input
              id="eligGpa"
              type="number"
              min={50}
              max={100}
              value={gpa}
              onChange={(e) => setGpa(Number(e.target.value || 70))}
              className="form-control"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="eligTest">English / Test Status</label>
            <select
              id="eligTest"
              className="form-control"
              value={test}
              onChange={(e) => setTest(e.target.value)}
            >
              <option value="ielts">IELTS 6.5+ / PTE 60+</option>
              <option value="gre">GRE 310+ &amp; IELTS Ready</option>
              <option value="none">Not Taken Yet</option>
            </select>
          </div>
        </div>
        <button type="submit" className="btn btn-gold" style={{ width: "100%" }}>
          Check Instant Match
        </button>
      </form>

      {result && (
        <div className="result-panel" style={{ marginTop: "20px" }}>
          <h4 style={{ marginBottom: "8px" }}>Personalized Profile Match: {result.country}</h4>
          <p style={{ marginBottom: "10px", fontSize: "0.94rem" }}>
            <strong>Recommended Tier:</strong> {result.tier}
          </p>
          <p style={{ marginBottom: "10px", fontSize: "0.94rem" }}>
            <strong>Post-Study Work:</strong> {result.psw}
          </p>
          <p style={{ marginBottom: "10px", fontSize: "0.94rem" }}>
            <strong>Scholarship Outlook:</strong> {result.scholarship}
          </p>
          <p style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>{result.testNote}</p>
        </div>
      )}
    </div>
  );
}
