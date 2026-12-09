

import { ArrowRight, MessageCircle, BriefcaseBusiness } from "lucide-react";
import { Link } from "react-router-dom";

export default function ProjectsHero() {
  const message =
    "Hello Energy Plan, I would like to know more about your projects and completed installations.";

  const whatsappLink = `https://wa.me/919162313786?text=${encodeURIComponent(
    message
  )}`;

  return (
    <section className="relative flex min-h-125 items-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2000&q=85')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-slate-950/70" />

      {/* Content */}
      <div className="relative mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-green-300/30 bg-green-500/20 px-4 py-2 text-sm font-semibold text-green-200">
            <BriefcaseBusiness size={17} />
            Our Work & Solutions
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Projects That Support a
            <span className="block text-green-400">
              Sustainable Future
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
            Explore Energy Plan's work across solar energy, water
            management, and organic solutions. Discover how sustainable
            ideas can be applied to real-world needs.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-7 py-3.5 font-semibold text-white transition hover:bg-green-700"
            >
              <MessageCircle size={20} />
              Discuss a Project
            </a>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#3a8c9a49] border border-white/70 px-7 py-3.5 font-semibold text-white transition hover:bg-white hover:text-slate-900"
            >
              Contact Us
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
