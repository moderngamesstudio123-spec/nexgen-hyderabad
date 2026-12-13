export interface CountryDetail {
  slug: string;
  name: string;
  badge: string;
  image: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  heroHeadline: string;
  heroSummary: string;
  facts: { label: string; value: string }[];
  whyStudy: string[];
  topUniversities: string[];
  popularCourses: string[];
  requirements: string[];
  scholarships: string[];
  visaInfo: string;
  faqs: { q: string; a: string }[];
}

export const countriesData: CountryDetail[] = [
  {
    slug: "uk",
    name: "United Kingdom",
    badge: "1-Year Master's • Graduate Route",
    image: "/images/dest-global.jpg",
    seoTitle: "Study in UK from Hyderabad | Top UK Education Consultants – NexGen",
    seoDescription:
      "Complete guide to Study in UK from Hyderabad: Russell Group universities, 1-year Master's without GRE, £2,000–£10,000 scholarships, UKVI Student Visa & 2-year Graduate Route PSW.",
    seoKeywords: [
      "study in UK from Hyderabad",
      "UK education consultants in Hyderabad",
      "1 year masters in UK for Indian students",
      "UK student visa consultants Ameerpet Hyderabad",
      "Russell Group universities admission Hyderabad",
    ],
    heroHeadline: "Study in the United Kingdom from Hyderabad",
    heroSummary:
      "Fast-track your global career with globally respected 1-year Master's degrees, no GRE requirement, automatic international bursaries, and a 2-year Graduate Route post-study work visa.",
    facts: [
      { label: "Master's Duration", value: "1 Year (Full-Time)" },
      { label: "Primary Intakes", value: "September & January" },
      { label: "Post-Study Work", value: "2 Years (Graduate Route)" },
      { label: "Part-Time Work", value: "20 Hours / Week" },
      { label: "Approx. Tuition", value: "£14,000 – £26,000 / year" },
      { label: "GRE / GMAT", value: "Not Required for Most Courses" },
    ],
    whyStudy: [
      "Save a full year of tuition and living expenses with intensive 1-year UK Master's programs.",
      "Home to 4 of the world's top 10 universities and 24 prestigious Russell Group research institutions.",
      "IELTS waiver available at select UK universities for students with 70%+ in Class 12 English.",
      "2-year Graduate Route work visa allows you to work in any sector without sponsorship initially.",
    ],
    topUniversities: [
      "University of Manchester",
      "University of Leeds",
      "University of Warwick",
      "University of Bristol",
      "University of Birmingham",
      "Queen Mary University of London",
      "University of Glasgow",
      "Coventry University & University of Hertfordshire",
    ],
    popularCourses: [
      "MSc Data Science & Artificial Intelligence",
      "MSc Business Analytics & Management",
      "MBA & International Finance",
      "MSc Cyber Security & Cloud Computing",
      "MSc Biotechnology & Public Health",
    ],
    requirements: [
      "Bachelor's degree with 55%–65%+ (or 60%+ for Russell Group universities).",
      "IELTS Academic 6.0–6.5 overall (no band < 5.5/6.0) or PTE 59+ (waivers available).",
      "Statement of Purpose (SOP), 2 Letters of Recommendation (LORs), and updated CV.",
      "28-day bank funds or sanctioned Education Loan covering 1-year tuition + living costs.",
    ],
    scholarships: [
      "GREAT Scholarships India (£10,000 tuition award)",
      "Chevening Scholarships (Full tuition + living stipend)",
      "Russell Group Merit Bursaries (£3,000 – £8,000)",
      "Early-Bird & Vice-Chancellor International Awards (£2,000 – £5,000)",
    ],
    visaInfo:
      "You will apply under the UKVI Student Route using your Confirmation of Acceptance for Studies (CAS), 28-day financial proof, TB test certificate from a UKVI-approved Hyderabad clinic, and Immigration Health Surcharge (IHS).",
    faqs: [
      {
        q: "Can I study in the UK without IELTS from Hyderabad?",
        a: "Yes. Several UK universities accept Class 12 CBSE/ICSE/State Board English scores (typically 70%+) or Medium of Instruction (MOI) certificates in place of IELTS.",
      },
      {
        q: "How much bank balance is required for a UK student visa?",
        a: "You must show 1st-year unpaid tuition plus 9 months of living expenses (£1,334/month in London or £1,023/month outside London) held for at least 28 consecutive days.",
      },
    ],
  },
  {
    slug: "australia",
    name: "Australia",
    badge: "Group of Eight • Subclass 485",
    image: "/images/dest-australia.jpg",
    seoTitle: "Study in Australia from Hyderabad | Australia Education Consultants – NexGen",
    seoDescription:
      "Top Australia education consultants in Ameerpet, Hyderabad. Group of Eight admissions, Genuine Student (GS) statement support, up to 50% scholarships & Subclass 500 student visa.",
    seoKeywords: [
      "study in Australia from Hyderabad",
      "Australia education consultants Hyderabad",
      "Australia student visa Subclass 500 Hyderabad",
      "Group of Eight universities Australia Hyderabad",
      "Australia PR pathway courses for Indian students",
    ],
    heroHeadline: "Study in Australia from Hyderabad",
    heroSummary:
      "Access world-ranked Group of Eight universities, high graduate salaries, up to 50% merit scholarships, and 2–4 years of Post-Study Work rights under Subclass 485.",
    facts: [
      { label: "Master's Duration", value: "1.5 – 2 Years" },
      { label: "Primary Intakes", value: "February & July" },
      { label: "Post-Study Work", value: "2 – 4 Years (Subclass 485)" },
      { label: "Part-Time Work", value: "48 Hours / Fortnight" },
      { label: "Approx. Tuition", value: "AUD 32,000 – 48,000 / year" },
      { label: "Visa Category", value: "Subclass 500 Student Visa" },
    ],
    whyStudy: [
      "7 Australian universities rank in the global top 100 (Melbourne, Sydney, UNSW, UQ, Monash, ANU, UWA).",
      "Extended Post-Study Work rights (extra 1–2 years) when studying in regional hubs like Adelaide, Perth, or Gold Coast.",
      "High minimum wage for part-time student jobs helps cover everyday living costs.",
      "Strong skilled migration alignment for IT, Engineering, Accounting, Nursing, and Healthcare graduates.",
    ],
    topUniversities: [
      "University of Melbourne",
      "UNSW Sydney",
      "University of Sydney",
      "Monash University",
      "University of Queensland",
      "UTS Sydney & RMIT Melbourne",
      "Deakin University & Macquarie University",
    ],
    popularCourses: [
      "Master of Data Science & AI",
      "Master of Information Technology & Cyber Security",
      "Master of Business Analytics / MBA",
      "Master of Professional Accounting & Finance",
      "Master of Engineering (Civil / Mechanical / Electrical)",
    ],
    requirements: [
      "Bachelor's degree with 60%–75%+ depending on university tier.",
      "IELTS 6.5 overall (no band < 6.0) or PTE Academic 58–65+.",
      "Genuine Student (GS) Statement explaining academic progression and career goals.",
      "Confirmation of Enrolment (CoE), OSHC health cover, and verified financial capacity.",
    ],
    scholarships: [
      "Australia Awards & Destination Australia (AUD 15,000 / year)",
      "Group of Eight Merit Bursaries (20% – 50% tuition waiver)",
      "UTS, RMIT & Deakin International Merit Scholarships (20% – 25%)",
    ],
    visaInfo:
      "Australian Subclass 500 requires your Confirmation of Enrolment (CoE), Genuine Student (GS) narrative, Overseas Student Health Cover (OSHC), HAP ID medicals, and verifiable liquid funds or education loan sanction.",
    faqs: [
      {
        q: "Is PTE accepted for Australian universities and visas?",
        a: "Yes, PTE Academic is 100% accepted by all Australian universities and the Department of Home Affairs for Subclass 500 visas.",
      },
      {
        q: "What is the Genuine Student (GS) requirement?",
        a: "The GS requirement replaces the old GTE statement with targeted questions assessing your study motivation, course relevance, and ties to your home country. Our Ameerpet editorial desk reviews every GS response.",
      },
    ],
  },
  {
    slug: "canada",
    name: "Canada",
    badge: "Co-op & PGWP • PR Friendly",
    image: "/images/dest-canada.jpg",
    seoTitle: "Study in Canada from Hyderabad | Canada Student Visa Consultants – NexGen",
    seoDescription:
      "Trusted Canada study abroad consultants in Hyderabad. U15 universities, co-op programs, PAL & GIC guidance, and up to 3-year Post-Graduation Work Permit (PGWP).",
    seoKeywords: [
      "study in Canada from Hyderabad",
      "Canada student visa consultants Hyderabad",
      "PGWP eligible universities Canada",
      "Canada co-op masters for Indian students",
    ],
    heroHeadline: "Study in Canada from Hyderabad",
    heroSummary:
      "Combine globally recognized degrees with paid industry co-op work terms and up to 3 years of Post-Graduation Work Permit (PGWP) in Toronto, Vancouver, and Waterloo.",
    facts: [
      { label: "Master's Duration", value: "1 – 2 Years" },
      { label: "Primary Intakes", value: "September, January & May" },
      { label: "Post-Study Work", value: "Up to 3 Years (PGWP)" },
      { label: "Part-Time Work", value: "24 Hours / Week" },
      { label: "Approx. Tuition", value: "CAD 20,000 – 38,000 / year" },
      { label: "Key Requirement", value: "PAL + GIC + DLI Admit" },
    ],
    whyStudy: [
      "Paid co-op semesters let you gain Canadian corporate experience before graduation.",
      "Up to 3-year PGWP after completing a 2-year degree (or eligible Master's).",
      "Clear pathways toward Canadian Permanent Residency via Express Entry and PNP.",
      "Safe, multicultural campuses in Toronto, Vancouver, Montreal, and Ottawa.",
    ],
    topUniversities: [
      "University of Toronto",
      "University of British Columbia (UBC)",
      "University of Waterloo",
      "McGill University",
      "Dalhousie University & University of Alberta",
      "York University & Concordia University",
    ],
    popularCourses: [
      "MEng / MSc Computer Science & AI",
      "Master of Data Analytics & Big Data",
      "MBA & Supply Chain Management",
      "MEng Electrical, Civil & Mechanical Engineering",
      "Master of Public Health & Biotechnology",
    ],
    requirements: [
      "4-year Bachelor's (or 3-year + PG Diploma) with 65%–75%+.",
      "IELTS 6.5 overall (no band < 6.0) or PTE/TOEFL.",
      "Letter of Acceptance from a Designated Learning Institution (DLI) & Provincial Attestation Letter (PAL) where required.",
      "1st-year tuition receipt + Guaranteed Investment Certificate (GIC) for living expenses.",
    ],
    scholarships: [
      "University Entrance & Graduate Fellowships (CAD 5,000 – 15,000)",
      "Vanier & Mitacs Research Awards",
      "Paid Co-op Work Placements (CAD 18–30/hr)",
    ],
    visaInfo:
      "NexGen handles DLI applications, Provincial Attestation Letter (PAL) coordination, GIC setup with Canadian partner banks, upfront eMedical, and IRCC Study Permit filing.",
    faqs: [
      {
        q: "Do Master's students in Canada get a 3-year PGWP?",
        a: "Yes, graduates of eligible Master's degree programs in Canada qualify for up to a 3-year Post-Graduation Work Permit (PGWP).",
      },
      {
        q: "How much GIC is needed for Canada?",
        a: "IRCC requires proof of living funds (CAD 20,635+ via GIC) in addition to your first-year tuition fee.",
      },
    ],
  },
  {
    slug: "usa",
    name: "United States",
    badge: "36-Month STEM OPT • Research",
    image: "/images/hero-banner.jpg",
    seoTitle: "Study in USA from Hyderabad | MS in USA Consultants – NexGen",
    seoDescription:
      "Top MS in USA consultants in Ameerpet, Hyderabad. University shortlisting, GRE/SOP strategy, Graduate Assistantships & 3-round F-1 visa mock interviews.",
    seoKeywords: [
      "MS in USA consultants in Hyderabad",
      "study in USA from Hyderabad",
      "US F1 visa mock interview Hyderabad",
      "STEM OPT USA Indian students",
    ],
    heroHeadline: "Study in the United States from Hyderabad",
    heroSummary:
      "Unlock Top 100 US STEM Master's and MBA programs with Teaching/Research Assistantships, 36 months of STEM OPT work authorization, and unmatched global tech careers.",
    facts: [
      { label: "Master's Duration", value: "1.5 – 2 Years" },
      { label: "Primary Intakes", value: "August (Fall) & January" },
      { label: "Post-Study Work", value: "Up to 36 Months (STEM OPT)" },
      { label: "Part-Time Work", value: "20 Hours / Week (On-Campus)" },
      { label: "Approx. Tuition", value: "$22,000 – $45,000 / year" },
      { label: "Visa Category", value: "F-1 Student Visa" },
    ],
    whyStudy: [
      "36-month STEM OPT allows 3 full years of US work experience in Tech, Engineering, and Analytics.",
      "Flexible credit system lets you tailor electives and pursue paid Graduate Assistantships (GA/RA/TA).",
      "Home to Silicon Valley, Wall Street, and the highest concentration of Fortune 500 employers.",
      "Many US universities now offer GRE waivers for strong academic profiles.",
    ],
    topUniversities: [
      "Arizona State University (ASU)",
      "Northeastern University",
      "University of Texas at Dallas (UTD)",
      "New York University (NYU)",
      "Purdue University",
      "University of Illinois Chicago & SUNY Buffalo",
    ],
    popularCourses: [
      "MS in Computer Science & Machine Learning",
      "MS in Data Science & Business Analytics",
      "MS in Information Systems & Management",
      "MS in Electrical & Computer Engineering",
      "STEM-Designated MBA",
    ],
    requirements: [
      "Bachelor's degree (3-year or 4-year accepted depending on university) with 65%–75%+.",
      "GRE (optional/waived at many universities) + IELTS 6.5+ / TOEFL 80+ / Duolingo 115+.",
      "Strong Statement of Purpose (SOP), 3 LORs, and technical resume.",
      "Liquid financial proof / education loan sanction for I-20 issuance.",
    ],
    scholarships: [
      "Graduate Teaching & Research Assistantships (Partial/Full tuition waiver + stipend)",
      "Departmental Merit Scholarships ($3,000 – $15,000)",
      "Fulbright-Nehru Master's Fellowships",
    ],
    visaInfo:
      "Our Ameerpet US desk prepares your I-20 financial packet, DS-160 form, SEVIS I-901 payment, and conducts 3 intensive 1-on-1 mock F-1 visa interviews tailored for the Hyderabad US Consulate.",
    faqs: [
      {
        q: "Can I get admission in USA without GRE?",
        a: "Yes! Many top US universities including ASU, Northeastern, and UTD offer GRE waivers or optional GRE policies for eligible applicants.",
      },
      {
        q: "How does NexGen prepare students for the F-1 visa interview?",
        a: "We conduct 3 rounds of realistic 1-on-1 mock interviews covering university choice, sponsor financials, and post-MS career plans.",
      },
    ],
  },
  {
    slug: "germany",
    name: "Germany",
    badge: "Zero / Low Tuition • TU9",
    image: "/images/dest-germany.jpg",
    seoTitle: "Study in Germany from Hyderabad | Germany Education Consultants – NexGen",
    seoDescription:
      "Best Germany education consultants in Hyderabad. Public tuition-free TU9 universities, English-taught MS programs, APS certificate & blocked account guidance.",
    seoKeywords: [
      "Germany education consultants in Hyderabad",
      "study in Germany from Hyderabad",
      "tuition free universities in Germany for Indian students",
      "APS certificate Germany Hyderabad",
    ],
    heroHeadline: "Study in Germany from Hyderabad",
    heroSummary:
      "Pursue world-renowned Engineering, AI, Automotive, and Management Master's degrees at TU9 public universities with zero or minimal tuition fees and an 18-month job-seeker visa.",
    facts: [
      { label: "Master's Duration", value: "2 Years" },
      { label: "Primary Intakes", value: "October (Winter) & April" },
      { label: "Post-Study Work", value: "18 Months Job Seeker Visa" },
      { label: "Part-Time Work", value: "140 Full / 280 Half Days/Yr" },
      { label: "Public Tuition", value: "€0 – €1,500 / Semester" },
      { label: "Key Step", value: "APS Certificate + Blocked Account" },
    ],
    whyStudy: [
      "Public universities in Germany charge little to no tuition fees—only a small semester contribution (€150–€350).",
      "Over 1,500+ English-taught Master's programs across Computer Science, Robotics, and Automotive.",
      "18-month post-study Job Seeker residence permit in Europe's strongest industrial economy.",
      "High-paying working student (Werkstudent) opportunities at Bosch, Siemens, SAP, and BMW.",
    ],
    topUniversities: [
      "Technical University of Munich (TUM)",
      "RWTH Aachen University",
      "TU Berlin",
      "University of Stuttgart",
      "Frankfurt School & GISMA / SRH",
    ],
    popularCourses: [
      "MSc Computer Science, AI & Robotics",
      "MSc Automotive & Mechanical Engineering",
      "MSc Data Science & Renewable Energy",
      "Master in International Management / Supply Chain",
    ],
    requirements: [
      "Bachelor's degree with 70%+ (for public universities) and relevant subject credits.",
      "IELTS 6.5+ (German A1/A2 helpful for daily life, optional for English-taught courses).",
      "Mandatory APS Certificate for Indian applicants.",
      "Blocked Account (Sperrkonto) showing €11,904/year for living expenses.",
    ],
    scholarships: [
      "DAAD Scholarships (€934/month + travel & health insurance)",
      "Deutschlandstipendium (€300/month)",
      "Zero-Tuition Public University Advantage",
    ],
    visaInfo:
      "NexGen guides you step-by-step through APS verification, Uni-Assist applications, Blocked Account opening, and VFS Hyderabad National D Student Visa filing.",
    faqs: [
      {
        q: "Is German language mandatory to study in Germany?",
        a: "No, hundreds of Master's programs at public and private German universities are taught 100% in English.",
      },
      {
        q: "What is an APS certificate?",
        a: "APS is a mandatory academic document verification required by the German Embassy for Indian students before visa filing. We help you apply early to avoid delays.",
      },
    ],
  },
  {
    slug: "ireland",
    name: "Ireland",
    badge: "EU Tech Hub • 2-Year Stay Back",
    image: "/images/dest-ireland.jpg",
    seoTitle: "Study in Ireland from Hyderabad | Ireland Education Consultants – NexGen",
    seoDescription:
      "Study in Ireland from Hyderabad with NexGen Consultants. 1-year Master's in Data Science, Cloud & Pharma at Trinity College Dublin, UCD & UCC with 2-year Stay Back visa.",
    seoKeywords: [
      "study in Ireland from Hyderabad",
      "Ireland education consultants Hyderabad",
      "Trinity College Dublin UCD admission Hyderabad",
      "Ireland 2 year stay back visa",
    ],
    heroHeadline: "Study in Ireland from Hyderabad",
    heroSummary:
      "Study in Europe's English-speaking Silicon Valley—home to Google, Meta, Apple, and Pfizer—with 1-year Master's degrees and a 2-year Third Level Graduate Stay Back visa.",
    facts: [
      { label: "Master's Duration", value: "1 Year" },
      { label: "Primary Intakes", value: "September & January" },
      { label: "Post-Study Work", value: "2 Years (Stamp 1G)" },
      { label: "Part-Time Work", value: "20 Hours / Week" },
      { label: "Approx. Tuition", value: "€13,000 – €24,000 / year" },
      { label: "Top Sectors", value: "Tech, Pharma & FinTech" },
    ],
    whyStudy: [
      "European headquarters of Google, Apple, Meta, Microsoft, Amazon, and top global Pharma giants.",
      "1-year Master's degree saves time and tuition while offering a 2-year Stay Back work visa.",
      "Only English-speaking country in the Eurozone with strong critical-skills work permit pathways.",
    ],
    topUniversities: [
      "Trinity College Dublin (TCD)",
      "University College Dublin (UCD)",
      "University of Galway",
      "University College Cork (UCC)",
      "Dublin City University (DCU)",
    ],
    popularCourses: [
      "MSc Data Analytics & Cloud Computing",
      "MSc Cyber Security & Software Engineering",
      "MSc Pharmaceutical & Bioprocess Engineering",
      "MSc FinTech & Business Analytics",
    ],
    requirements: [
      "Bachelor's degree with 60%–70%+.",
      "IELTS 6.5 overall (no band < 6.0) or PTE/Duolingo.",
      "SOP, 2 LORs, and verified education loan / bank funds (€10,000+ living proof + tuition).",
    ],
    scholarships: [
      "Government of Ireland International Education Scholarship (€10,000 + full fee waiver)",
      "UCD & Trinity Global Excellence Scholarships (€2,000 – €5,000)",
    ],
    visaInfo:
      "Ireland student visa processing requires university offer, tuition payment proof, medical insurance, and clean financial sponsorship—all audited by our Ameerpet team.",
    faqs: [
      {
        q: "How long is the post-study work visa in Ireland?",
        a: "Master's graduates in Ireland receive a 2-year Stamp 1G Stay Back visa to work full-time.",
      },
    ],
  },
  {
    slug: "new-zealand",
    name: "New Zealand",
    badge: "Top 3% Global Unis • 3-Yr PSW",
    image: "/images/dest-nz.jpg",
    seoTitle: "Study in New Zealand from Hyderabad | NZ Education Consultants – NexGen",
    seoDescription:
      "Study in New Zealand from Hyderabad. All 8 universities in the global top 3%, up to 3-year Post-Study Work visa, and Green List skilled migration pathways.",
    seoKeywords: [
      "study in New Zealand from Hyderabad",
      "New Zealand education consultants Hyderabad",
      "University of Auckland admission Hyderabad",
      "New Zealand 3 year post study work visa",
    ],
    heroHeadline: "Study in New Zealand from Hyderabad",
    heroSummary:
      "Experience world-class research across New Zealand's 8 top-ranked universities with up to 3 years of Post-Study Work rights and Green List career pathways.",
    facts: [
      { label: "Master's Duration", value: "1 – 2 Years" },
      { label: "Primary Intakes", value: "February & July" },
      { label: "Post-Study Work", value: "Up to 3 Years" },
      { label: "Part-Time Work", value: "20 Hours / Week" },
      { label: "Approx. Tuition", value: "NZD 30,000 – 44,000 / year" },
      { label: "Partner Rights", value: "Spouse Work Rights on Select Master's" },
    ],
    whyStudy: [
      "All 8 public universities in New Zealand rank in the top 3% globally.",
      "Master's and PhD graduates qualify for a 3-year Post-Study Work Visa.",
      "Safe, welcoming environment with high demand on New Zealand's Green List for IT, Engineering, and Construction.",
    ],
    topUniversities: [
      "University of Auckland",
      "University of Otago",
      "Victoria University of Wellington",
      "University of Canterbury",
      "Auckland University of Technology (AUT)",
    ],
    popularCourses: [
      "Master of Data Science & Information Technology",
      "Master of Engineering Project Management",
      "Master of Business & Supply Chain",
      "Master of Environmental & Agricultural Sciences",
    ],
    requirements: [
      "Bachelor's degree with 60%–70%+.",
      "IELTS 6.5 overall (no band < 6.0) or PTE 58+.",
      "SOP, transcripts, and Funds Transfer Scheme (FTS) / education loan proof.",
    ],
    scholarships: [
      "New Zealand Excellence Awards (NZD 10,000)",
      "University of Auckland International Student Excellence Scholarship",
    ],
    visaInfo:
      "New Zealand student visas require an unconditional offer, medical & police clearance, and living funds (NZD 20,000/year) via FTS or approved education loan.",
    faqs: [
      {
        q: "Can Master's students in New Zealand get a 3-year work visa?",
        a: "Yes, completing a full-time Master's degree (Level 9) in New Zealand makes you eligible for a 3-year open Post-Study Work Visa.",
      },
    ],
  },
];

export function getCountryBySlug(slug: string): CountryDetail | undefined {
  return countriesData.find((c) => c.slug === slug);
}
