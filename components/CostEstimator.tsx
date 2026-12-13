"use client";

import { useState } from "react";

export default function CostEstimator() {
  const [country, setCountry] = useState("Australia");
  const [degree, setDegree] = useState("masters");
  const [lifestyle, setLifestyle] = useState("metro");

  const baseTuition: Record<string, number> = {
    Australia: degree === "masters" ? 24 : 21,
    UK: degree === "masters" ? 21 : 19,
    USA: degree === "masters" ? 28 : 26,
    Canada: degree === "masters" ? 18 : 17,
    Germany: 1.5,
    Ireland: degree === "masters" ? 17 : 15,
  };

  const living: Record<string, number> = {
    Australia: lifestyle === "metro" ? 13.5 : 10.5,
    UK: lifestyle === "metro" ? 14 : 10.5,
    USA: lifestyle === "metro" ? 15 : 11,
    Canada: lifestyle === "metro" ? 12 : 9.5,
    Germany: lifestyle === "metro" ? 10.5 : 9,
    Ireland: lifestyle === "metro" ? 12.5 : 9.5,
  };

  const t = baseTuition[country];
  const l = living[country];
  const total = (t + l).toFixed(1);

  return (
    <div className="widget-box">
      <div className="form-group">
        <label htmlFor="costCountry">Country</label>
        <select
          id="costCountry"
          className="form-control"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
        >
          <option value="Australia">Australia</option>
          <option value="UK">United Kingdom</option>
          <option value="USA">United States</option>
          <option value="Canada">Canada</option>
          <option value="Germany">Germany</option>
          <option value="Ireland">Ireland</option>
        </select>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="costDegree">Degree Level</label>
          <select
            id="costDegree"
            className="form-control"
            value={degree}
            onChange={(e) => setDegree(e.target.value)}
          >
            <option value="masters">Master&apos;s / MBA</option>
            <option value="bachelors">Bachelor&apos;s</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="costLifestyle">City Tier</label>
          <select
            id="costLifestyle"
            className="form-control"
            value={lifestyle}
            onChange={(e) => setLifestyle(e.target.value)}
          >
            <option value="metro">Metro (Sydney / London / NY)</option>
            <option value="regional">Regional / Tier-2 City</option>
          </select>
        </div>
      </div>

      <div className="result-panel" style={{ marginTop: "16px" }}>
        <h4 style={{ marginBottom: "10px" }}>Estimated Annual Budget — {country}</h4>
        <p><strong>Annual Tuition:</strong> ₹{t} Lakhs (approx.)</p>
        <p><strong>Living &amp; Accommodation:</strong> ₹{l} Lakhs / year</p>
        <p style={{ marginTop: "8px", fontSize: "1.08rem", color: "var(--primary)" }}>
          <strong>Total Estimated Outlay: ₹{total} Lakhs / year</strong>
        </p>
        <p style={{ fontSize: "0.86rem", color: "var(--text-muted)", marginTop: "6px" }}>
          Part-time work rights &amp; merit scholarships can offset 25%–45% of living costs.
        </p>
      </div>
    </div>
  );
}
