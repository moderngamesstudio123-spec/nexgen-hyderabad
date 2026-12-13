"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/destinations", label: "Countries" },
  { href: "/services", label: "Services" },
  { href: "/visas", label: "Visas" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact Us" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-left">
            <span className="topbar-address">
              <strong>Hyderabad Office:</strong> 4th Floor, 403, Nagajyothi Residency, Dharam Karam Road, Ameerpet
            </span>
            <span className="topbar-mobile-city">
              <strong>Ameerpet, Hyderabad</strong>
            </span>
          </div>
          <div className="topbar-right">
            <span>
              Call:{" "}
              <a href="tel:+919160161616"><strong>+91 91601 61616</strong></a>
              <span className="topbar-alt-phone"> | <a href="tel:+918977372777"><strong>+91 89773 72777</strong></a></span>
            </span>
            <span className="topbar-hours">Mon–Sat: 10:00 AM – 7:00 PM</span>
          </div>
        </div>
      </div>

      <header className={`navbar${scrolled ? " scrolled" : ""}`}>
        <div className="container nav-inner">
          <Link href="/" className="brand" onClick={() => setMenuOpen(false)}>
            <img
              src="/images/nexgen-logo.png"
              alt="NexGen Education & Migration Consultants"
              className="brand-logo"
            />
          </Link>

          <ul className={`nav-links${menuOpen ? " open" : ""}`}>
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={active ? "active" : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="nav-cta">
            <Link href="/contact" className="btn btn-gold">
              Book Free Consultation
            </Link>
            <button
              type="button"
              className="mobile-toggle"
              aria-label="Toggle Menu"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
