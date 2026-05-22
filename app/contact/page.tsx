import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact Us | Hidhaya Dental Clinic – Villapuram, Madurai",
  description: "Get in touch with Hidhaya Dental Clinic — Plot 4623, TNHB Colony, Villapuram, Madurai-625012. Phone: +91 8754957247. Email: hidhaya@hidhayadental.com.",
  keywords: ["contact Hidhaya Dental Clinic", "dental clinic phone Madurai", "dental clinic address Villapuram", "dentist email Madurai"],
  openGraph: { title: "Contact Us | Hidhaya Dental Clinic", description: "Reach Hidhaya Dental Clinic by phone, email, or WhatsApp. We're here to help.", type: "website", locale: "en_IN" },
};

export default function ContactPage() {
  return (
    <>
      <section className="page-banner">
        <div className="container-narrow py-16 relative">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-300 mb-4">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true" style={{ color: "var(--teal)" }}>/</li>
              <li aria-current="page" className="text-white">Contact</li>
            </ol>
          </nav>
          <h1 className="text-4xl sm:text-5xl font-bold text-white">Contact Us</h1>
          <p className="mt-4 text-lg text-slate-300 max-w-3xl">We&apos;d love to hear from you — whether it&apos;s a question, a follow-up, or to book a visit.</p>
        </div>
      </section>

      <section className="bg-white section-padding">
        <div className="container-narrow grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <article className="card p-8">
              <h2 className="text-2xl font-bold" style={{ color: "var(--navy)" }}>Get In Touch</h2>
              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex items-start gap-4">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full shrink-0" style={{ background: "var(--surface)", color: "var(--teal-dark)" }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                  </span>
                  <div><p className="font-semibold" style={{ color: "var(--navy)" }}>Address</p><address className="not-italic mt-1 text-slate-600 leading-relaxed">Hidhaya Dental Clinic,<br />Plot 4623, TNHB Colony,<br />Villapuram, Madurai-625012,<br />Tamil Nadu</address></div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full shrink-0" style={{ background: "var(--surface)", color: "var(--teal-dark)" }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                  </span>
                  <div><p className="font-semibold" style={{ color: "var(--navy)" }}>Phone</p><a href="tel:+918754957247" className="mt-1 inline-block text-slate-600 hover:opacity-80 transition-opacity">+91 8754957247</a></div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full shrink-0" style={{ background: "var(--surface)", color: "var(--teal-dark)" }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                  </span>
                  <div><p className="font-semibold" style={{ color: "var(--navy)" }}>Email</p><a href="mailto:hidhaya@hidhayadental.com" className="mt-1 inline-block text-slate-600 hover:opacity-80 transition-opacity break-all">hidhaya@hidhayadental.com</a></div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full text-white shrink-0" style={{ background: "#25d366" }}>
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.47-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.07-.12-.27-.2-.57-.35M12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.88 9.88M20.46 3.49A11.82 11.82 0 0 0 12.05.01C5.5.01.16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.17-3.48-8.41" /></svg>
                  </span>
                  <div><p className="font-semibold" style={{ color: "var(--navy)" }}>WhatsApp</p><a href="https://wa.me/918754957247" target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-slate-600 hover:opacity-80 transition-opacity">Chat on WhatsApp</a></div>
                </li>
              </ul>
            </article>

            <article className="card p-8">
              <h3 className="text-xl font-bold" style={{ color: "var(--navy)" }}>Clinic Hours</h3>
              <dl className="mt-4 text-sm space-y-3">
                <div><dt className="font-semibold" style={{ color: "var(--navy)" }}>Monday – Saturday</dt><dd className="mt-1 text-slate-600">10:00 AM – 1:30 PM &amp; 5:00 PM – 9:30 PM</dd></div>
                <div className="pt-3 border-t border-slate-100"><dt className="font-semibold" style={{ color: "var(--navy)" }}>Sunday</dt><dd className="mt-1 text-red-600 font-medium">Closed</dd></div>
              </dl>
            </article>
          </div>

          <div className="rounded-xl overflow-hidden border border-slate-200 shadow-md">
            <iframe title="Hidhaya Dental Clinic location on Google Maps" src="https://maps.google.com/maps?q=plot+4623+tnhb+colony+villapuram&z=17&output=embed" width="100%" height="400" style={{ border: 0, display: "block" }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>

      <section className="bg-white pb-20">
        <div className="container-narrow">
          <div className="rounded-2xl p-10 text-center border" style={{ background: "var(--surface)", borderColor: "#dbeef1" }}>
            <h2 className="text-2xl sm:text-3xl font-bold" style={{ color: "var(--navy)" }}>Ready to visit us?</h2>
            <p className="mt-3 text-slate-600">We are here to help you achieve a healthy, beautiful smile.</p>
            <div className="mt-6"><Link href="/appointment" className="btn-primary">Make an Appointment</Link></div>
          </div>
        </div>
      </section>
    </>
  );
}
