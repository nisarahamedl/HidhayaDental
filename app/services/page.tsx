import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Services | Hidhaya Dental Clinic – Villapuram, Madurai",
  description:
    "Comprehensive dental services in Madurai — consultations, scaling & polishing, root canal, crowns, dentures, teeth whitening, child dental care, orthodontics and more.",
  keywords: ["dental services Madurai", "teeth cleaning Madurai", "root canal Villapuram", "braces Madurai", "tooth extraction Madurai", "teeth whitening Madurai", "child dental care Madurai"],
  openGraph: { title: "Our Services | Hidhaya Dental Clinic", description: "From routine check-ups to advanced procedures — quality dental care in Villapuram, Madurai.", type: "website", locale: "en_IN" },
};

type IconProps = React.SVGProps<SVGSVGElement>;
const Icon = ({ children, ...props }: IconProps & { children: React.ReactNode }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8" aria-hidden="true" {...props}>{children}</svg>
);

const general = [
  { title: "Dental Consultation", desc: "Personalized consultation to understand your dental needs and recommend the best course of treatment.", icon: (<Icon><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></Icon>) },
  { title: "Oral Examination", desc: "Thorough examination of teeth, gums, and oral tissues to detect issues early.", icon: (<Icon><circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></Icon>) },
  { title: "Scaling & Polishing", desc: "Professional cleaning to remove plaque and tartar build-up for healthier gums.", icon: (<Icon><path d="M9 3v18" /><path d="M5 7l4-4 4 4" /><path d="M15 14l4 4-4 4" /><path d="M19 18H5" /></Icon>) },
  { title: "Tooth Pain Management", desc: "Quick relief and diagnosis for toothaches, sensitivity, and oral discomfort.", icon: (<Icon><path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" /></Icon>) },
  { title: "Gum Treatment", desc: "Treatment for swollen, bleeding, or receding gums to restore periodontal health.", icon: (<Icon><path d="M12 2C8 2 5 5 5 9c0 4 3 6 7 13 4-7 7-9 7-13 0-4-3-7-7-7z" /><circle cx="12" cy="9" r="2" /></Icon>) },
];

const major = [
  { title: "Dental Extraction", desc: "Safe and painless removal of damaged or problematic teeth.", icon: (<Icon><path d="M12 2c3 0 5 2 5 5 0 4-2 5-2 9 0 3-1 6-3 6s-3-3-3-6c0-4-2-5-2-9 0-3 2-5 5-5z" /></Icon>) },
  { title: "Tooth-Colored Filling", desc: "Natural-looking composite fillings to restore decayed teeth.", icon: (<Icon><circle cx="12" cy="12" r="9" /><path d="M8 12h8" /><path d="M12 8v8" /></Icon>) },
  { title: "Root Canal Treatment (RCT)", desc: "Save infected teeth with precise, pain-free root canal therapy.", icon: (<Icon><path d="M12 2v20" /><path d="M8 6c0 4 0 7-4 9" /><path d="M16 6c0 4 0 7 4 9" /></Icon>) },
  { title: "Crown & Bridge", desc: "Custom-made prosthetics to restore damaged or missing teeth.", icon: (<Icon><path d="M3 18l3-10 3 5 3-8 3 8 3-5 3 10z" /><path d="M3 18h18" /></Icon>) },
  { title: "Dentures (Complete & Partial)", desc: "Comfortable, natural-looking dentures for missing teeth replacement.", icon: (<Icon><path d="M4 10c0-3 3-5 8-5s8 2 8 5c0 4-2 9-4 9-1 0-2-2-4-2s-3 2-4 2c-2 0-4-5-4-9z" /></Icon>) },
  { title: "Teeth Whitening", desc: "Professional whitening for a brighter, more confident smile.", icon: (<Icon><path d="M12 2l2 6h6l-5 4 2 7-5-4-5 4 2-7-5-4h6z" /></Icon>) },
  { title: "Child Dental Care", desc: "Gentle dental care tailored for children in a friendly environment.", icon: (<Icon><circle cx="12" cy="8" r="4" /><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" /></Icon>) },
];

const specialists = [
  { title: "Orthodontist", focus: "Braces & Aligners", desc: "Straighten teeth and correct bite issues with modern orthodontic solutions." },
  { title: "Endodontist", focus: "Advanced RCT", desc: "Specialized root canal procedures for complex cases." },
  { title: "Periodontist", focus: "Gum Surgeries", desc: "Advanced gum treatments and surgical procedures for periodontal disease." },
  { title: "Oral Surgeon", focus: "Wisdom Tooth Removal", desc: "Surgical extraction of impacted or problematic wisdom teeth." },
  { title: "Pedodontist", focus: "Children's Dentistry", desc: "Specialized dental care for infants, children, and teens in a gentle, child-friendly way." },
];

type Service = { title: string; desc: string; icon: React.ReactNode };
function ServiceCard({ s }: { s: Service }) {
  return (
    <li className="svc-card !text-left">
      <div className="svc-icon">{s.icon}</div>
      <h3 className="text-lg font-bold" style={{ color: "var(--navy)" }}>{s.title}</h3>
      <p className="mt-2 text-sm text-slate-600 leading-relaxed">{s.desc}</p>
    </li>
  );
}

export default function ServicesPage() {
  return (
    <>
      <section className="page-banner">
        <div className="container-narrow py-16 relative">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-300 mb-4">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true" style={{ color: "var(--teal)" }}>/</li>
              <li aria-current="page" className="text-white">Services</li>
            </ol>
          </nav>
          <h1 className="text-4xl sm:text-5xl font-bold text-white">Our Services</h1>
          <p className="mt-4 text-lg text-slate-300 max-w-3xl">From routine check-ups to advanced procedures, our clinic offers a full range of dental treatments — delivered with care, precision, and modern technology.</p>
        </div>
      </section>

      <section className="bg-white section-padding">
        <div className="container-narrow">
          <div className="text-center max-w-2xl mx-auto">
            <p className="eyebrow justify-center">Everyday care</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold" style={{ color: "var(--navy)" }}>General Dentistry</h2>
            <p className="mt-3 text-slate-600">Preventive and routine dental services to keep your smile healthy year-round.</p>
          </div>
          <ul className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{general.map((s) => <ServiceCard key={s.title} s={s} />)}</ul>
        </div>
      </section>

      <section style={{ background: "var(--surface)" }} className="section-padding">
        <div className="container-narrow">
          <div className="text-center max-w-2xl mx-auto">
            <p className="eyebrow justify-center">Restorative &amp; cosmetic</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold" style={{ color: "var(--navy)" }}>Major Dental Procedures</h2>
            <p className="mt-3 text-slate-600">Advanced treatments to restore your smile, comfort, and confidence.</p>
          </div>
          <ul className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{major.map((s) => <ServiceCard key={s.title} s={s} />)}</ul>
        </div>
      </section>

      <section className="bg-white section-padding">
        <div className="container-narrow">
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
            <p className="eyebrow justify-center">Visiting experts</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold" style={{ color: "var(--navy)" }}>Specialist Services</h2>
            <span className="mt-4 inline-block px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">By Appointment Only</span>
          </div>
          <ul className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {specialists.map((s) => (
              <li key={s.title} className="bg-white rounded-xl border border-slate-100 p-6 pl-7 hover:shadow-lg transition-shadow" style={{ borderLeft: "4px solid var(--teal)" }}>
                <h3 className="text-lg font-bold" style={{ color: "var(--navy)" }}>{s.title}</h3>
                <p className="mt-1 text-sm font-semibold" style={{ color: "var(--teal-dark)" }}>Focus: {s.focus}</p>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{s.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section style={{ background: "var(--navy)" }} className="text-white section-padding text-center relative overflow-hidden">
        <div aria-hidden="true" className="absolute -right-16 -top-16 w-72 h-72 rounded-full" style={{ background: "rgba(22,179,192,0.18)" }} />
        <div className="container-narrow max-w-3xl relative">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Need a Consultation?</h2>
          <p className="mt-4 text-slate-300 leading-relaxed">Our team is ready to help with personalized recommendations and transparent pricing.</p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/appointment" className="btn-primary">Make an Appointment</Link>
            <a href="tel:+918754957247" className="btn-white-outline">Call Us Now</a>
          </div>
        </div>
      </section>
    </>
  );
}
