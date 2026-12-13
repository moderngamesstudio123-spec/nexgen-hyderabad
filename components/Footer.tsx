import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <img
              src="/images/nexgen-logo.png"
              alt="NexGen Education & Migration Consultants"
              className="footer-logo"
            />
            <p style={{ fontSize: "0.9rem", lineHeight: 1.7 }}>
              Premium overseas education &amp; migration consultancy empowering Hyderabad students to secure admissions, scholarships, and visas at the world&apos;s finest universities.
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/destinations">Countries</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/visas">Visas</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/test-prep">Test Prep &amp; Scholarships</Link></li>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h4>Top Destinations</h4>
            <ul>
              <li><Link href="/destinations">Study in Australia</Link></li>
              <li><Link href="/destinations">Study in United Kingdom</Link></li>
              <li><Link href="/destinations">Study in United States</Link></li>
              <li><Link href="/destinations">Study in Canada</Link></li>
              <li><Link href="/destinations">Study in Germany &amp; Ireland</Link></li>
            </ul>
          </div>
          <div>
            <h4>Hyderabad Office</h4>
            <ul>
              <li>4th Floor, 403, 7-168/1 Nagajyothi Residency</li>
              <li>Dharam Karam Road, Ameerpet</li>
              <li>Hyderabad, Telangana 500016</li>
              <li><strong>+91 91601 61616</strong></li>
              <li><strong>+91 89773 72777</strong></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>&copy; 2026 NexGen Education &amp; Migration Consultants. All Rights Reserved.</span>
          <div style={{ display: "flex", gap: "18px", flexWrap: "wrap" }}>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms">Terms &amp; Disclaimer</Link>
            <Link href="/site-map">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
