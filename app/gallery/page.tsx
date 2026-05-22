import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Gallery | Hidhaya Dental Clinic",
  description: "Take a look inside Hidhaya Dental Clinic in Villapuram, Madurai — our modern treatment room, two advanced dental chairs, and welcoming clinic exterior.",
  keywords: ["Hidhaya Dental Clinic photos", "dental clinic Madurai gallery", "modern dental chair Madurai", "clinic interior Villapuram"],
  openGraph: { title: "Gallery | Hidhaya Dental Clinic", description: "A glimpse into our modern clinic and welcoming environment.", type: "website", locale: "en_IN" },
};

const images = [
  { src: "/images/Image (19).jpg", alt: "Hidhaya Dental Clinic exterior signboard at night", label: "Clinic Exterior" },
  { src: "/images/Image (16).jpg", alt: "Treatment room with two dental chairs and staff attending patients", label: "Treatment Room" },
  { src: "/images/Image (17).jpg", alt: "Two modern dental chairs – pink and green – in the clinic", label: "Dental Chairs" },
];

export default function GalleryPage() {
  return (
    <>
      <section className="page-banner">
        <div className="container-narrow py-16 relative">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-300 mb-4">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true" style={{ color: "var(--teal)" }}>/</li>
              <li aria-current="page" className="text-white">Gallery</li>
            </ol>
          </nav>
          <h1 className="text-4xl sm:text-5xl font-bold text-white">Our Gallery</h1>
          <p className="mt-4 text-lg text-slate-300 max-w-3xl">A glimpse into our modern clinic and welcoming environment.</p>
        </div>
      </section>

      <section className="bg-white section-padding">
        <div className="container-narrow">
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {images.map((img, i) => {
              const isOddLast = images.length % 2 === 1 && i === images.length - 1;
              return (
                <li key={img.src} className={isOddLast ? "sm:col-span-2 sm:max-w-2xl sm:mx-auto sm:w-full" : ""}>
                  <figure className="rounded-xl overflow-hidden shadow-md border border-slate-100 bg-white">
                    <div className="relative aspect-video overflow-hidden">
                      <Image src={img.src} alt={img.alt} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover transition-transform duration-300 hover:scale-105" />
                    </div>
                    <figcaption className="bg-white text-center font-semibold py-3 px-4" style={{ color: "var(--navy)" }}>{img.label}</figcaption>
                  </figure>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section style={{ background: "var(--surface)" }} className="section-padding">
        <div className="container-narrow max-w-3xl text-center">
          <h2 className="text-2xl sm:text-3xl font-bold" style={{ color: "var(--navy)" }}>Want to see our clinic in person? Schedule a visit.</h2>
          <div className="mt-6"><Link href="/appointment" className="btn-primary">Make an Appointment</Link></div>
        </div>
      </section>
    </>
  );
}
