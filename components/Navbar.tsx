"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/appointment", label: "Appointment" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

function ToothLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7" aria-hidden="true">
      <path d="M12 2C9.5 2 8.4 3 6.5 3 4.6 3 3 4.6 3 7c0 2.2.7 3.6 1.3 6.4.4 1.9.6 4 1 5.6.3 1.2.8 2 1.7 2 1 0 1.3-1 1.6-2.4.3-1.5.5-2.9 1.4-2.9.9 0 1.1 1.4 1.4 2.9.3 1.4.6 2.4 1.6 2.4.9 0 1.4-.8 1.7-2 .4-1.6.6-3.7 1-5.6C20.3 10.6 21 9.2 21 7c0-2.4-1.6-4-3.5-4C15.6 3 14.5 2 12 2z" />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header>
      {/* Top utility bar */}
      <div style={{ background: "var(--navy)" }} className="text-slate-200 text-xs">
        <div className="container-narrow flex flex-wrap items-center justify-between gap-2 py-2">
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline">Trusted Dental Care in Villapuram, Madurai</span>
            <span className="sm:hidden">Hidhaya Dental Clinic</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="tel:+918754957247" className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
              +91 8754957247
            </a>
            <a href="mailto:hidhaya@hidhayadental.com" className="hidden md:inline-flex items-center gap-1.5 hover:text-white transition-colors">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
              hidhaya@hidhayadental.com
            </a>
            <a href="https://wa.me/918754957247" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="hover:text-white transition-colors">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.47-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.07-.12-.27-.2-.57-.35M12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.88 9.88M20.46 3.49A11.82 11.82 0 0 0 12.05.01C5.5.01.16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.17-3.48-8.41" /></svg>
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className={`sticky top-0 z-50 bg-white transition-shadow duration-200 ${scrolled ? "shadow-md" : ""}`}>
        <nav aria-label="Primary" className="container-narrow flex items-center justify-between py-4">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Hidhaya Dental Clinic — Home">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-white" style={{ background: "var(--teal)" }}>
              <ToothLogo />
            </span>
            <span className="text-lg font-bold leading-tight" style={{ color: "var(--navy)" }}>
              Hidhaya<span style={{ color: "var(--teal)" }}> Dental</span>
            </span>
          </Link>

          <ul className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="px-3 py-2 rounded-md text-sm font-semibold transition-colors"
                  style={
                    isActive(link.href)
                      ? { color: "var(--teal-dark)" }
                      : { color: "var(--navy)" }
                  }
                  aria-current={isActive(link.href) ? "page" : undefined}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="ml-2">
              <a href="tel:+918754957247" className="btn-primary text-sm" style={{ padding: "0.55rem 1.1rem" }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                Call Now
              </a>
            </li>
          </ul>

          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-md transition-colors"
            style={{ color: "var(--navy)" }}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6" aria-hidden="true"><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></svg>
            )}
          </button>
        </nav>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-out bg-white border-t border-slate-100 ${open ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"}`}
        >
          <ul className="container-narrow flex flex-col gap-1 py-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block px-3 py-2 rounded-md text-base font-semibold transition-colors"
                  style={
                    isActive(link.href)
                      ? { color: "var(--teal-dark)", background: "var(--surface)" }
                      : { color: "var(--navy)" }
                  }
                  aria-current={isActive(link.href) ? "page" : undefined}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="mt-2">
              <a href="tel:+918754957247" className="btn-primary w-full">
                Call Now: +91 8754957247
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Teal info strip */}
      <div style={{ background: "var(--teal)" }} className="text-white">
        <div className="container-narrow grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-white/20" style={{ borderColor: "rgba(255,255,255,0.2)" }}>
          <div className="flex items-center gap-3 py-4 sm:pr-6">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/15 shrink-0">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
            </span>
            <div className="text-sm leading-tight">
              <div className="opacity-80 text-xs uppercase tracking-wide">Call Us</div>
              <a href="tel:+918754957247" className="font-semibold">+91 8754957247</a>
            </div>
          </div>
          <div className="flex items-center gap-3 py-4 sm:px-6">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/15 shrink-0">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
            </span>
            <div className="text-sm leading-tight">
              <div className="opacity-80 text-xs uppercase tracking-wide">Opening Hours</div>
              <div className="font-semibold">Mon–Sat: 10AM–1:30PM &amp; 5–9:30PM</div>
            </div>
          </div>
          <div className="flex items-center gap-3 py-4 sm:pl-6">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/15 shrink-0">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
            </span>
            <div className="text-sm leading-tight">
              <div className="opacity-80 text-xs uppercase tracking-wide">Address</div>
              <div className="font-semibold">TNHB Colony, Villapuram, Madurai</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
