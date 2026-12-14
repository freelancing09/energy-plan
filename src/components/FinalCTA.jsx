

import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export default function FinalCTA() {
  const phoneNumber = "919162313786";

  const message = encodeURIComponent(
    "Hello Energy Plan, I would like to know more about your sustainable solutions."
  );

  const whatsappLink = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <section className="relative overflow-hidden bg-slate-900 py-20">
      {/* Decorative background elements */}
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-green-500/10 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <span className="inline-block rounded-full border border-green-400/30 bg-green-400/10 px-4 py-2 text-sm font-semibold text-green-400">
          Let's Build a Greener Future
        </span>

        <h2 className="mt-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
          Ready to Make Your Life More Sustainable?
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
          Whether you need solar installation, water treatment,
          organic gardening, or creative advertising and event
          promotion, Energy Plan is ready to discuss your requirements.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-7 py-4 font-semibold text-white transition hover:bg-green-700 sm:w-auto"
          >
            <MessageCircle size={20} />
            Chat on WhatsApp
            <ArrowRight size={18} />
          </a>

          <Link
            to="/contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/50 px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-slate-900 sm:w-auto"
          >
            <Phone size={20} />
            Contact Our Team
          </Link>
        </div>

        <p className="mt-8 text-sm text-slate-400">
          Energy Plan — A Trusted Partner for Sustainable Energy and a Better Future.
        </p>
      </div>
    </section>
  );
}
