import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Book an Appointment | Hidhaya Dental Clinic – Villapuram, Madurai",
  description: "Book your dental appointment at Hidhaya Dental Clinic, Villapuram, Madurai. Call +91 8754957247. Open Mon–Sat, 10 AM–1:30 PM & 5 PM–9:30 PM.",
  keywords: ["book dental appointment Madurai", "dentist appointment Villapuram", "dental clinic timings Madurai", "Hidhaya Dental appointment"],
  openGraph: { title: "Book an Appointment | Hidhaya Dental Clinic", description: "Call to book your appointment. Walk-ins welcome during clinic hours.", type: "website", locale: "en_IN" },
};

export default function AppointmentPage() {
  return (
    <>
      <section className="page-banner">
        <div className="container-narrow py-16 relative">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-300 mb-4">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true" style={{ color: "var(--teal)" }}>/</li>
              <li aria-current="page" className="text-white">Appointment</li>
            </ol>
          </nav>
          <h1 className="text-4xl sm:text-5xl font-bold text-white">Book an Appointment</h1>
          <p className="mt-4 text-lg text-slate-300 max-w-3xl">Schedule your visit at Hidhaya Dental Clinic — we&apos;re happy to answer any questions before you come in.</p>
        </div>
      </section>

      <section className="bg-white section-padding">
        <div className="container-narrow max-w-3xl">
          <article className="rounded-2xl p-8 sm:p-10 text-center border" style={{ background: "var(--surface)", borderColor: "#dbeef1" }}>
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full text-white mb-4" style={{ background: "var(--teal)" }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
            </div>
            <p className="text-slate-600 leading-relaxed">We currently do not offer online booking. Please call us directly to schedule your appointment.</p>
            <a href="tel:+918754957247" className="mt-6 inline-block text-3xl sm:text-4xl font-bold hover:opacity-80 transition-opacity" style={{ color: "var(--teal-dark)" }} aria-label="Call to book an appointment">+91 8754957247</a>
            <p className="mt-4 text-sm text-slate-500">Walk-ins are welcome during clinic hours.</p>
          </article>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            <article className="card p-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full" style={{ background: "var(--surface)", color: "var(--teal-dark)" }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                </span>
                <h3 className="text-lg font-bold" style={{ color: "var(--navy)" }}>Clinic Timings</h3>
              </div>
              <dl className="mt-5 space-y-3 text-sm">
                <div><dt className="font-semibold" style={{ color: "var(--navy)" }}>Monday – Saturday</dt><dd className="mt-1 text-slate-600">Morning: 10:00 AM – 1:30 PM</dd><dd className="text-slate-600">Evening: 5:00 PM – 9:30 PM</dd></div>
                <div className="pt-3 border-t border-slate-100"><dt className="font-semibold" style={{ color: "var(--navy)" }}>Sunday</dt><dd className="mt-1 text-red-600 font-medium">Closed</dd></div>
              </dl>
            </article>

            <article className="card p-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full" style={{ background: "var(--surface)", color: "var(--teal-dark)" }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                </span>
                <h3 className="text-lg font-bold" style={{ color: "var(--navy)" }}>Find Us</h3>
              </div>
              <address className="mt-5 not-italic text-sm text-slate-600 leading-relaxed">Hidhaya Dental Clinic<br />Plot 4623, TNHB Colony<br />Villapuram, Madurai-625012<br />Tamil Nadu, India</address>
            </article>
          </div>

          <div className="mt-8 rounded-xl overflow-hidden border border-slate-200 shadow-sm">
            <iframe title="Hidhaya Dental Clinic location on Google Maps" src="https://maps.google.com/maps?q=plot+4623+tnhb+colony+villapuram&z=17&output=embed" width="100%" height="300" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>
    </>
  );
}
