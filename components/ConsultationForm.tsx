"use client";

import { FormEvent, useState } from "react";

interface ConsultationFormProps {
  variant?: "hero" | "contact";
}

export default function ConsultationForm({ variant = "hero" }: ConsultationFormProps) {
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") || "Student").trim();
    setToastMsg(
      `Thank you, ${name}! Your free consultation with a Senior NexGen Ameerpet Counselor is confirmed. We will reach out within 2 business hours.`
    );
    e.currentTarget.reset();
    setTimeout(() => setToastMsg(null), 5000);
  };

  return (
    <>
      <form className="consultation-form" onSubmit={handleSubmit}>
        {variant === "contact" ? (
          <>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="cName">Full Name *</label>
                <input id="cName" name="name" type="text" className="form-control" placeholder="Your Full Name" required />
              </div>
              <div className="form-group">
                <label htmlFor="cPhone">Phone / WhatsApp *</label>
                <input id="cPhone" name="phone" type="tel" className="form-control" placeholder="+91 91601 XXXXX" required />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="cEmail">Email Address *</label>
                <input id="cEmail" name="email" type="email" className="form-control" placeholder="you@example.com" required />
              </div>
              <div className="form-group">
                <label htmlFor="cBranch">Consultation Mode</label>
                <select id="cBranch" name="branch" className="form-control">
                  <option>Ameerpet Office (In-Person)</option>
                  <option>Online Video Consultation</option>
                </select>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="cCountry">Target Study Country</label>
                <select id="cCountry" name="country" className="form-control">
                  <option>United Kingdom</option>
                  <option>Australia</option>
                  <option>Canada</option>
                  <option>United States</option>
                  <option>Germany</option>
                  <option>Ireland / New Zealand / Europe</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="cDegree">Planned Degree</label>
                <select id="cDegree" name="degree" className="form-control">
                  <option>Master&apos;s / MS / MSc</option>
                  <option>MBA / Management</option>
                  <option>Bachelor&apos;s / UG</option>
                  <option>PhD / Research</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="cNotes">Academic Score &amp; Questions (Optional)</label>
              <textarea
                id="cNotes"
                name="notes"
                rows={3}
                className="form-control"
                placeholder="e.g., B.Tech CSE 7.8 CGPA, planning for Feb 2027 Australia intake..."
              />
            </div>
          </>
        ) : (
          <>
            <div className="form-group">
              <label htmlFor="heroName">Full Name</label>
              <input id="heroName" name="name" type="text" className="form-control" placeholder="e.g., Aarav Reddy" required />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="heroPhone">Mobile / WhatsApp</label>
                <input id="heroPhone" name="phone" type="tel" className="form-control" placeholder="+91 91601 XXXXX" required />
              </div>
              <div className="form-group">
                <label htmlFor="heroBranch">Consultation Mode</label>
                <select id="heroBranch" name="branch" className="form-control">
                  <option>Ameerpet Office (In-Person)</option>
                  <option>Online Video Session</option>
                </select>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="heroCountry">Target Destination</label>
                <select id="heroCountry" name="country" className="form-control">
                  <option>United Kingdom</option>
                  <option>Australia</option>
                  <option>Canada</option>
                  <option>United States</option>
                  <option>Germany</option>
                  <option>Ireland / New Zealand / Europe</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="heroIntake">Target Intake</label>
                <select id="heroIntake" name="intake" className="form-control">
                  <option>Feb / Jul 2027</option>
                  <option>Sep / Fall 2027</option>
                  <option>Jan 2028</option>
                </select>
              </div>
            </div>
          </>
        )}

        <button type="submit" className="btn btn-gold" style={{ width: "100%" }}>
          Book Free Consultation
        </button>
      </form>

      {toastMsg && <div className="toast">{toastMsg}</div>}
    </>
  );
}
