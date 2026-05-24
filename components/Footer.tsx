import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ background: "var(--navy)" }} className="text-slate-300" role="contentinfo">
      <div className="container-narrow py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Identity */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-white" style={{ background: "var(--teal)" }}>
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7" aria-hidden="true"><path d="M12 2C9.5 2 8.4 3 6.5 3 4.6 3 3 4.6 3 7c0 2.2.7 3.6 1.3 6.4.4 1.9.6 4 1 5.6.3 1.2.8 2 1.7 2 1 0 1.3-1 1.6-2.4.3-1.5.5-2.9 1.4-2.9.9 0 1.1 1.4 1.4 2.9.3 1.4.6 2.4 1.6 2.4.9 0 1.4-.8 1.7-2 .4-1.6.6-3.7 1-5.6C20.3 10.6 21 9.2 21 7c0-2.4-1.6-4-3.5-4C15.6 3 14.5 2 12 2z" /></svg>
              </span>
              <span className="text-lg font-bold text-white">Hidhaya Dental</span>
            </div>
            <p className="text-sm leading-relaxed">
              Providing compassionate, high-quality dental care in Villapuram,
              Madurai and surrounding areas since 2016.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-white">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full" style={{ background: "rgba(22,179,192,0.25)" }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
              </span>
              Trusted by families across Tamil Nadu
            </div>
          </div>

          {/* Quick Links */}
          <nav aria-label="Footer quick links">
            <h2 className="text-base font-bold text-white mb-4">Quick Links</h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/services", label: "Services" },
                { href: "/appointment", label: "Appointment" },
                { href: "/contact", label: "Contact" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-flex items-center gap-2 hover:text-white transition-colors">
                    <span aria-hidden="true" style={{ color: "var(--teal)" }}>›</span>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Footer services">
            <h2 className="text-base font-bold text-white mb-4">Our Services</h2>
            <ul className="space-y-2.5 text-sm">
              {[
                "Scaling & Polishing",
                "Root Canal Treatment",
                "Crown & Bridge",
                "Teeth Whitening",
                "Child Dental Care",
              ].map((s) => (
                <li key={s}>
                  <Link href="/services" className="inline-flex items-center gap-2 hover:text-white transition-colors">
                    <span aria-hidden="true" style={{ color: "var(--teal)" }}>›</span>
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className="text-base font-bold text-white mb-4">Contact</h2>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <svg viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 mt-0.5 shrink-0" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                <span>Plot 4623, TNHB Colony, Villapuram, Madurai-625012, Tamil Nadu</span>
              </li>
              <li className="flex items-start gap-3">
                <svg viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 mt-0.5 shrink-0" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                <a href="tel:+918754957247" className="hover:text-white transition-colors">+91 8754957247</a>
              </li>
              <li className="flex items-start gap-3">
                <svg viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 mt-0.5 shrink-0" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                <a href="mailto:hidhaya@hidhayadental.com" className="hover:text-white transition-colors break-all">hidhaya@hidhayadental.com</a>
              </li>
              <li className="flex items-start gap-3">
                <svg viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 mt-0.5 shrink-0" aria-hidden="true"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                <span>Mon–Sat: 10:00 AM – 1:30 PM &amp; 6:00 PM – 9:30 PM</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div style={{ borderTop: "1px solid rgba(255,255,255,0.12)" }}>
        <div className="container-narrow py-5 text-center text-xs text-slate-400">
          © 2026 Hidhaya Dental Clinic — Villapuram, Madurai. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
