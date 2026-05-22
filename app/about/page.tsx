import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About Us | Hidhaya Dental Clinic – Dr. K. Fowzil Hidhaya, BDS",
  description:
    "Meet Dr. K. Fowzil Hidhaya, BDS — founder of Hidhaya Dental Clinic in Villapuram, Madurai. 10+ years of experience providing affordable, ethical, patient-centric dental care.",
  keywords: [
    "Dr. K. Fowzil Hidhaya",
    "BDS Madurai",
    "about Hidhaya dental clinic",
    "dentist Villapuram",
    "Sri Ramachandra University dentist",
  ],
  openGraph: {
    title: "About Us | Hidhaya Dental Clinic",
    description: "Meet Dr. K. Fowzil Hidhaya, BDS and discover our clinic in Villapuram, Madurai.",
    type: "website",
    locale: "en_IN",
  },
};

const ICON = "w-7 h-7";
const facilities = [
  { title: "Two Advanced Dental Chairs", desc: "Modern, ergonomically designed chairs for maximum patient comfort during every procedure.", icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={ICON} aria-hidden="true"><path d="M6 4h12v6H6z" /><path d="M4 10h16v4H4z" /><path d="M8 14v6" /><path d="M16 14v6" /></svg>) },
  { title: "Sterilization & Infection Control", desc: "Strict sterilization and infection-control protocols on every instrument, every visit.", icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={ICON} aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></svg>) },
  { title: "Comfortable Waiting Area", desc: "A relaxed and welcoming space where patients and families feel at ease before their visit.", icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={ICON} aria-hidden="true"><path d="M3 21v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7" /><path d="M5 12V9a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3" /><path d="M3 17h18" /></svg>) },
  { title: "Duty Doctor Support", desc: "A qualified duty doctor is present during all clinic hours to assist with patient care.", icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={ICON} aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" /></svg>) },
  { title: "Specialist Visits", desc: "Visiting orthodontists, endodontists, periodontists and oral surgeons available by appointment.", icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={ICON} aria-hidden="true"><path d="M8 2v4" /><path d="M16 2v4" /><rect x="3" y="6" width="18" height="15" rx="2" /><path d="M3 10h18" /></svg>) },
  { title: "In-House Mini Pharmacy", desc: "Dental medicines available on-site so you can start your treatment plan right away.", icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={ICON} aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M12 7v10" /><path d="M7 12h10" /></svg>) },
];

const strengths = [
  "Gentle and precise treatment",
  "Accurate diagnosis",
  "Ethical and patient-centric care",
  "Affordable pricing without compromising quality",
];

export default function AboutPage() {
  return (
    <>
      <section className="page-banner">
        <div className="container-narrow py-16 relative">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-300 mb-4">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true" style={{ color: "var(--teal)" }}>/</li>
              <li aria-current="page" className="text-white">About Us</li>
            </ol>
          </nav>
          <h1 className="text-4xl sm:text-5xl font-bold text-white">About Us</h1>
          <p className="mt-4 text-lg text-slate-300 max-w-3xl">
            Compassionate dental care rooted in expertise, ethics, and affordability — serving Villapuram, Madurai and beyond since 2016.
          </p>
        </div>
      </section>

      <section className="bg-white section-padding">
        <div className="container-narrow grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="eyebrow">Founder &amp; lead dentist</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold" style={{ color: "var(--navy)" }}>About Dr. K. Fowzil Hidhaya, BDS</h2>
            <div className="mt-5 space-y-4 text-slate-600 leading-relaxed">
              <p>Dr. K. Fowzil Hidhaya graduated with a Bachelor of Dental Surgery (BDS) from <strong style={{ color: "var(--navy)" }}>Sri Ramachandra University, Chennai</strong>{" "}in 2016, one of South India&apos;s leading institutions for medical and dental education.</p>
              <p>Soon after graduating, Dr. Hidhaya established Hidhaya Dental Clinic in Villapuram, Madurai with a clear vision: to bring modern, affordable dental care closer to families in the area.</p>
              <p>Nearly a decade later, the clinic is known across Tamil Nadu for trustworthy, gentle treatment and a calm patient experience.</p>
            </div>
            <ul className="mt-8 space-y-3">
              {strengths.map((s) => (
                <li key={s} className="flex items-start gap-3 text-slate-700">
                  <span aria-hidden="true" className="inline-flex items-center justify-center w-6 h-6 rounded-full shrink-0 mt-0.5 text-white" style={{ background: "var(--teal)" }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5"><polyline points="20 6 9 17 4 12" /></svg>
                  </span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-slate-600 leading-relaxed">This combination of values has made Hidhaya Dental Clinic a preferred choice for patients from Villapuram, Madurai and surrounding districts.</p>
          </div>
          <figure className="relative rounded-2xl overflow-hidden shadow-xl bg-slate-100 aspect-[4/5]">
            <Image src="/images/doctor photo.jpg" alt="Dr. K. Fowzil Hidhaya, BDS — Founder of Hidhaya Dental Clinic" fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </figure>
        </div>
      </section>

      <section style={{ background: "var(--surface)" }} className="section-padding">
        <div className="container-narrow">
          <div className="text-center max-w-3xl mx-auto">
            <p className="eyebrow justify-center">Inside the clinic</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold" style={{ color: "var(--navy)" }}>Our Clinic</h2>
            <p className="mt-3 text-slate-600">Every corner of Hidhaya Dental Clinic is designed to be comfortable, hygienic, and modern — so your visit feels easy from start to finish.</p>
          </div>
          <ul className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities.map((f) => (
              <li key={f.title} className="svc-card !text-left">
                <div className="svc-icon">{f.icon}</div>
                <h3 className="text-lg font-bold" style={{ color: "var(--navy)" }}>{f.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{f.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white section-padding">
        <div className="container-narrow max-w-3xl text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4" style={{ background: "var(--surface)", color: "var(--teal-dark)" }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8" aria-hidden="true"><path d="M12 5.5c-1-2-3-2.5-4.5-2.5C5 3 3 5 3 8c0 4 4 7 9 13 5-6 9-9 9-13 0-3-2-5-4.5-5-1.5 0-3.5.5-4.5 2.5z" /></svg>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold" style={{ color: "var(--navy)" }}>Our Vision</h2>
          <blockquote className="mt-8 relative">
            <p className="text-xl sm:text-2xl text-slate-700 italic leading-relaxed px-4">To provide high-quality, affordable, and compassionate dental care for every patient.</p>
          </blockquote>
          <p className="mt-8 text-sm font-semibold tracking-wide" style={{ color: "var(--teal-dark)" }}>— Dr. K. Fowzil Hidhaya, Founder</p>
        </div>
      </section>

      <section style={{ background: "var(--navy)" }} className="text-white section-padding text-center relative overflow-hidden">
        <div aria-hidden="true" className="absolute -right-16 -top-16 w-72 h-72 rounded-full" style={{ background: "rgba(22,179,192,0.18)" }} />
        <div className="container-narrow max-w-3xl relative">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Ready for Your Next Visit?</h2>
          <p className="mt-4 text-slate-300 leading-relaxed">Experience gentle, professional dental care from a team that puts your comfort first.</p>
          <div className="mt-8"><Link href="/appointment" className="btn-primary">Make an Appointment</Link></div>
        </div>
      </section>
    </>
  );
}
