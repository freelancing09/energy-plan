

import { Link } from "react-router-dom";
import { ArrowRight, Droplets, MessageCircle } from "lucide-react";

export default function WaterHero() {
  const message =
    "Hello Energy Plan, I would like to know more about your water treatment solutions.";

  const whatsappLink = `https://wa.me/919162313786?text=${encodeURIComponent(
    message
  )}`;

  return (
    <section className="relative flex min-h-145 items-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1530053969600-caed2596d242?auto=format&fit=crop&w=2000&q=85')",
        }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-linear-to-r from-slate-950/90 via-slate-900/70 to-slate-900/30" />

      {/* Content */}
      <div className="relative mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="max-w-3xl">

          <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm">
            <Droplets size={17} className="text-sky-300" />
            Clean Water, Better Living
          </div>

          <h1 className="mt-7 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
            Clean Water Solutions
            <span className="block text-sky-300">
              for a Healthier Future
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
            Explore water treatment, purification and water management
            solutions designed around your household, commercial or industrial
            requirements.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-sky-600 px-7 py-3.5 font-semibold text-white transition hover:bg-transparent hover:text-sky-600 hover:ring-1 hover:ring-sky-600"
            >
              <MessageCircle size={19} />
              Enquire on WhatsApp
            </a>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white px-7 py-3.5 font-semibold text-white transition hover:bg-white"
            >
              Contact Us
              <ArrowRight size={19} />
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 text-sm text-slate-200">
            <span className="flex items-center gap-2">
              <Droplets size={17} className="text-sky-300" />
              Water Purification
            </span>

            <span className="flex items-center gap-2">
              <Droplets size={17} className="text-sky-300" />
              Water Management
            </span>

            <span className="flex items-center gap-2">
              <Droplets size={17} className="text-sky-300" />
              Sustainable Solutions
            </span>
          </div>

        </div>
      </div>
    </section>
  );
}
