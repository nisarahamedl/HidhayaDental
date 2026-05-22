import Link from "next/link";
import Image from "next/image";

const services = [
  {
    title: "General Dentistry",
    desc: "Consultations, oral exams, scaling & polishing, and gum care to keep your smile healthy.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-9 h-9" aria-hidden="true"><path d="M12 2C9.5 2 8.4 3 6.5 3 4.6 3 3 4.6 3 7c0 2.2.7 3.6 1.3 6.4.4 1.9.6 4 1 5.6.3 1.2.8 2 1.7 2 1 0 1.3-1 1.6-2.4.3-1.5.5-2.9 1.4-2.9.9 0 1.1 1.4 1.4 2.9.3 1.4.6 2.4 1.6 2.4.9 0 1.4-.8 1.7-2 .4-1.6.6-3.7 1-5.6C20.3 10.6 21 9.2 21 7c0-2.4-1.6-4-3.5-4C15.6 3 14.5 2 12 2z" /></svg>
    ),
    featured: false,
  },
  {
    title: "Root Canal Treatment",
    desc: "Save infected teeth with precise, pain-free root canal therapy and restore your comfort.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-9 h-9" aria-hidden="true"><path d="M12 2v20" /><path d="M8 6c0 4 0 7-4 9" /><path d="M16 6c0 4 0 7 4 9" /></svg>
    ),
    featured: true,
  },
  {
    title: "Crowns & Orthodontics",
    desc: "Crown & bridge work plus braces and aligners through our visiting specialist team.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-9 h-9" aria-hidden="true"><path d="M3 18l3-10 3 5 3-8 3 8 3-5 3 10z" /><path d="M3 18h18" /></svg>
    ),
    featured: false,
  },
];

const highlights = [
  { icon: "🦷", title: "10+ Years of Experience", desc: "Nearly a decade of trusted dental care in the community." },
  { icon: "💰", title: "Affordable & Transparent", desc: "Quality treatment at honest, budget-friendly prices." },
  { icon: "🏥", title: "Fully Equipped Clinic", desc: "Two advanced dental chairs with modern instruments." },
  { icon: "👨‍⚕️", title: "Specialist Tie-Ups", desc: "Orthodontist, Endodontist, Periodontist & Oral Surgeon by appointment." },
  { icon: "🩺", title: "Duty Doctor Available", desc: "A qualified duty doctor present during all clinic hours." },
  { icon: "🗺️", title: "Patients Across Tamil Nadu", desc: "Trusted by families from Villapuram, Madurai and beyond." },
  { icon: "💊", title: "In-House Mini Pharmacy", desc: "Dental medicines available on-site after treatment." },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section style={{ background: "var(--surface)" }}>
        <div className="container-narrow grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-16 lg:py-20">
          <div>
            <p className="eyebrow">Welcome to Hidhaya Dental Clinic</p>
            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.1]" style={{ color: "var(--navy)" }}>
              Make Your Dental <span style={{ color: "var(--teal)" }}>Experience</span> a Lot Brighter
            </h1>
            <p className="mt-5 text-lg text-slate-600 max-w-xl">
              At Hidhaya Dental Clinic in Villapuram, Madurai, we provide gentle,
              affordable, high-quality care — always working to earn our patients&apos;
              trust and a confident smile.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/appointment" className="btn-primary">Make an Appointment</Link>
              <Link href="/services" className="btn-outline">Our Services</Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full" style={{ background: "var(--teal)", color: "#fff" }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
                </span>
                10+ years of trusted care
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full" style={{ background: "var(--teal)", color: "#fff" }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
                </span>
                Specialist tie-ups available
              </div>
            </div>
          </div>

          <div className="relative">
            <div aria-hidden="true" className="absolute -inset-4 rounded-[2rem]" style={{ background: "rgba(22,179,192,0.12)" }} />
            <figure className="relative rounded-[1.5rem] overflow-hidden shadow-xl aspect-[4/3] bg-slate-100">
              <Image
                src="/images/Image (16).jpg"
                alt="Hidhaya Dental Clinic team treating patients in the treatment room"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* Services teaser */}
      <section className="bg-white section-padding">
        <div className="container-narrow">
          <div className="text-center max-w-2xl mx-auto">
            <p className="eyebrow justify-center">What we do</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold" style={{ color: "var(--navy)" }}>
              Discover The Services We Provide
            </h2>
            <p className="mt-3 text-slate-600">
              From routine check-ups to advanced procedures, our clinic offers a
              full range of dental treatments delivered with care and precision.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((s) => (
              <article key={s.title} className={`svc-card ${s.featured ? "svc-card-feature" : ""}`}>
                <div className="svc-icon mx-auto">{s.icon}</div>
                <h3 className="text-xl font-bold">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{s.desc}</p>
                <Link
                  href="/services"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold"
                  style={{ color: s.featured ? "#fff" : "var(--teal-dark)" }}
                >
                  Read More
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About strip */}
      <section style={{ background: "var(--surface)" }} className="section-padding">
        <div className="container-narrow grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <figure className="relative rounded-2xl overflow-hidden shadow-xl bg-slate-100 aspect-[4/5] max-w-sm w-full mx-auto lg:order-last">
            <Image
              src="/images/doctor photo.jpg"
              alt="Dr. K. Fowzil Hidhaya, BDS — Founder of Hidhaya Dental Clinic"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </figure>
          <div>
            <p className="eyebrow">About our clinic</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold" style={{ color: "var(--navy)" }}>
              Compassionate Care from Dr. K. Fowzil Hidhaya, BDS
            </h2>
            <div className="mt-5 space-y-4 text-slate-600 leading-relaxed">
              <p>
                Founded by Dr. K. Fowzil Hidhaya, a graduate of Sri Ramachandra
                University, Chennai, Hidhaya Dental Clinic has served Villapuram,
                Madurai and surrounding areas with compassion and expertise.
              </p>
              <p>
                With over 10 years of experience, we&apos;ve built a reputation for
                honest care, modern treatment, and warm hospitality — trusted by
                patients across Tamil Nadu.
              </p>
            </div>
            <div className="mt-8">
              <Link href="/about" className="btn-outline">Learn More About Us</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-white section-padding">
        <div className="container-narrow">
          <div className="text-center max-w-2xl mx-auto">
            <p className="eyebrow justify-center">Why choose us</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold" style={{ color: "var(--navy)" }}>
              A Clinic Built Around Your Comfort
            </h2>
          </div>
          <ul className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((h) => (
              <li key={h.title} className="card p-6 text-left">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full text-2xl" style={{ background: "var(--surface)" }}>
                  <span aria-hidden="true">{h.icon}</span>
                </div>
                <h3 className="mt-4 text-lg font-bold" style={{ color: "var(--navy)" }}>{h.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{h.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "var(--navy)" }} className="text-white section-padding relative overflow-hidden">
        <div aria-hidden="true" className="absolute -right-16 -top-16 w-72 h-72 rounded-full" style={{ background: "rgba(22,179,192,0.18)" }} />
        <div className="container-narrow text-center relative">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4" style={{ background: "rgba(22,179,192,0.25)" }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8" aria-hidden="true"><path d="M12 5.5c-1-2-3-2.5-4.5-2.5C5 3 3 5 3 8c0 4 4 7 9 13 5-6 9-9 9-13 0-3-2-5-4.5-5-1.5 0-3.5.5-4.5 2.5z" /></svg>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Ready to Visit?</h2>
          <p className="mt-4 text-slate-300 text-lg max-w-2xl mx-auto">
            Experience gentle, professional dental care from a team that puts your
            comfort first. Call us today or book your appointment.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/appointment" className="btn-primary">Make an Appointment</Link>
            <a href="tel:+918754957247" className="btn-white-outline">Call: +91 8754957247</a>
          </div>
        </div>
      </section>
    </>
  );
}
