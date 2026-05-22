import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Patient Testimonials | Hidhaya Dental Clinic – Madurai",
  description: "Read what our patients say about Hidhaya Dental Clinic in Villapuram, Madurai — gentle care, painless treatment, modern equipment, and friendly staff.",
  keywords: ["dental clinic reviews Madurai", "Hidhaya Dental testimonials", "patient reviews dentist Villapuram", "best dentist reviews Madurai"],
  openGraph: { title: "Patient Testimonials | Hidhaya Dental Clinic", description: "Hear what our patients have to say about our care, clinic and team.", type: "website", locale: "en_IN" },
};

const testimonials = [
  { quote: "Very gentle and caring doctor. My root canal was painless. I highly recommend Hidhaya Dental Clinic.", name: "Patient from Villapuram" },
  { quote: "Affordable treatment with excellent results. The clinic is well-maintained and the staff is very courteous.", name: "Patient from Madurai" },
  { quote: "Clean clinic, modern equipment, and friendly staff. My kids love coming here for their dental check-ups.", name: "Patient from Anna Nagar" },
  { quote: "People from our area always trust this clinic for dental issues. Dr. Hidhaya is very skilled and patient.", name: "Patient from Villapuram" },
];

function Star() {
  return (<svg viewBox="0 0 24 24" fill="#f59e0b" className="w-5 h-5" aria-hidden="true"><polygon points="12,2 15,9 22,9.3 17,14 18.5,21 12,17.3 5.5,21 7,14 2,9.3 9,9" /></svg>);
}

export default function TestimonialsPage() {
  return (
    <>
      <section className="page-banner">
        <div className="container-narrow py-16 relative">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-300 mb-4">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true" style={{ color: "var(--teal)" }}>/</li>
              <li aria-current="page" className="text-white">Testimonials</li>
            </ol>
          </nav>
          <h1 className="text-4xl sm:text-5xl font-bold text-white">Patient Testimonials</h1>
          <p className="mt-4 text-lg text-slate-300 max-w-3xl">Hear what our patients have to say about their experience at Hidhaya Dental Clinic.</p>
        </div>
      </section>

      <section className="bg-white section-padding">
        <div className="container-narrow">
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <li key={i} className="relative rounded-xl p-8 pt-12 border hover:shadow-lg transition-shadow" style={{ background: "var(--surface)", borderColor: "#dbeef1" }}>
                <svg viewBox="0 0 24 24" fill="currentColor" className="absolute top-4 left-4 w-10 h-10" style={{ color: "rgba(22,179,192,0.3)" }} aria-hidden="true"><path d="M9 7H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v1a3 3 0 0 1-3 3v2a5 5 0 0 0 5-5V9a2 2 0 0 0 0-2zm12 0h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v1a3 3 0 0 1-3 3v2a5 5 0 0 0 5-5V9a2 2 0 0 0 0-2z" /></svg>
                <div className="flex gap-1 mb-3" aria-label="5 out of 5 stars">{[...Array(5)].map((_, idx) => <Star key={idx} />)}</div>
                <p className="italic text-slate-700 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                <p className="mt-5 font-semibold" style={{ color: "var(--teal-dark)" }}>— {t.name}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section style={{ background: "var(--navy)" }} className="text-white section-padding text-center relative overflow-hidden">
        <div aria-hidden="true" className="absolute -right-16 -top-16 w-72 h-72 rounded-full" style={{ background: "rgba(22,179,192,0.18)" }} />
        <div className="container-narrow max-w-3xl relative">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Experience the Difference</h2>
          <p className="mt-4 text-slate-300 leading-relaxed">Join hundreds of happy patients who&apos;ve trusted Hidhaya Dental Clinic with their smiles.</p>
          <div className="mt-8"><Link href="/appointment" className="btn-primary">Make an Appointment</Link></div>
        </div>
      </section>
    </>
  );
}
