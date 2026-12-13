"use client";

import Link from "next/link";
import { useState } from "react";

const checklists: Record<string, string[]> = {
  australia: [
    "Confirmation of Enrolment (CoE) from Australian University",
    "Genuine Student (GS) Statement reviewed by NexGen Advisors",
    "Overseas Student Health Cover (OSHC) policy",
    "Financial Capacity Proof (Education Loan Sanction / Fixed Deposits)",
    "IELTS / PTE Academic Scorecard & Academic Transcripts",
    "HAP ID Medical Examination & Biometrics",
  ],
  uk: [
    "Confirmation of Acceptance for Studies (CAS) Letter",
    "28-Day Bank Statement / Education Loan Sanction Letter",
    "TB Test Certificate from UKVI-Approved Clinic in Hyderabad",
    "Immigration Health Surcharge (IHS) Payment Receipt",
    "ATAS Certificate (if applicable for STEM courses)",
  ],
  usa: [
    "Form I-20 issued by SEVP-certified US University",
    "DS-160 Confirmation & SEVIS I-901 Fee Receipt",
    "Liquid Funds & Sponsor Affidavit of Support",
    "3 Rounds of NexGen 1-on-1 Mock F-1 Visa Interviews",
    "Valid Passport, GRE/TOEFL/IELTS Scores & Transcripts",
  ],
  canada: [
    "Provincial Attestation Letter (PAL) & DLI Letter of Acceptance",
    "Guaranteed Investment Certificate (GIC) Proof",
    "First-Year Tuition Fee Payment Receipt",
    "Upfront Medical Exam (eMedical) & Statement of Purpose",
    "Biometrics Appointment Confirmation",
  ],
};

export default function VisaChecklist() {
  const [country, setCountry] = useState("australia");
  const items = checklists[country] || checklists.australia;

  return (
    <div className="grid-2" style={{ alignItems: "center", gap: "48px" }}>
      <div>
        <span className="eyebrow">Interactive Visa Tool</span>
        <h2>Student Visa Document Checklist</h2>
        <p style={{ color: "var(--text-muted)", marginBottom: "20px" }}>
          Select your target country to preview the mandatory academic, financial, and compliance documents required for a smooth visa approval.
        </p>
        <div className="form-group">
          <label htmlFor="visaCountrySelect">Select Destination Country</label>
          <select
            id="visaCountrySelect"
            className="form-control"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
          >
            <option value="australia">Australia (Subclass 500)</option>
            <option value="uk">United Kingdom (Student Route)</option>
            <option value="usa">United States (F-1 Visa)</option>
            <option value="canada">Canada (Study Permit)</option>
          </select>
        </div>
        <Link href="/contact" className="btn btn-gold">
          Get Free Document Audit
        </Link>
      </div>

      <div className="result-panel">
        <img
          src="/images/header-services.jpg"
          alt="NexGen Visa & Document Advisory Lounge"
          className="card-media"
        />
        <h4 style={{ marginBottom: "14px" }}>Required Visa Documentation</h4>
        <ul style={{ listStyle: "none", fontSize: "0.96rem", color: "var(--text-primary)" }}>
          {items.map((item) => (
            <li key={item} style={{ marginBottom: "8px" }}>
              ✓ {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
