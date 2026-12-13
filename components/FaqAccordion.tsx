"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Why is NexGen ranked among the top study abroad consultants in Hyderabad?",
    a: "NexGen Consultants combines direct partnerships with 750+ global universities (including Australia's Group of Eight and UK Russell Group) with dedicated 1-on-1 counselors, transparent zero-fee partner applications, and a 98% student visa approval rate at our Ameerpet, Hyderabad office.",
  },
  {
    q: "Do you charge any counselling or application processing fees?",
    a: "Your initial profile evaluation, university shortlisting, and applications to our 750+ partner universities carry ₹0 processing fees. We also provide university application fee waivers wherever eligible.",
  },
  {
    q: "Can you help with education loans and scholarships from Hyderabad?",
    a: "Yes. Our dedicated financial desk coordinates directly with SBI, Bank of Baroda, HDFC Credila, and Axis Bank for collateral and non-collateral education loans, while our admissions team targets automatic and merit scholarships worth up to 50% tuition.",
  },
  {
    q: "Which study abroad destinations are best for post-study work and PR?",
    a: "Australia (2–4 years Subclass 485 PSW), Canada (up to 3 years PGWP), and the UK (2 years Graduate Route) offer strong post-study work pathways. Our counselors map your degree to high-demand skill shortage lists before you apply.",
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="faq-list" style={{ maxWidth: "860px", margin: "0 auto" }}>
      {faqs.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q} className={`faq-item${isOpen ? " open" : ""}`}>
            <button
              type="button"
              className="faq-question"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
            >
              <span>{item.q}</span>
              <span className="icon">+</span>
            </button>
            {isOpen && <div className="faq-answer">{item.a}</div>}
          </div>
        );
      })}
    </div>
  );
}
