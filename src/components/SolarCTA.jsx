

import { MessageCircle, ArrowRight, Sun } from "lucide-react";
import { Link } from "react-router-dom";

export default function SolarCTA() {
  const message =
    "Hello Energy Plan, I am interested in your solar energy solutions. Please share more details.";

  const whatsappLink = `https://wa.me/919162313786?text=${encodeURIComponent(
    message
  )}`;

  return (
    <section className="relative overflow-hidden bg-green-800 py-20">
      {/* Decorative background elements */}
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-green-700 opacity-50" />
      <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-green-700 opacity-50" />

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/15 text-yellow-300">
          <Sun size={34} />
        </div>

        <h2 className="mt-7 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
          Ready to Switch to Solar Energy?
        </h2>

        <p className="mx-auto mt-5 max-w-2xl leading-8 text-green-100">
          Take the first step towards cleaner energy. Connect with Energy Plan
          to discuss your requirements and explore a suitable solar solution
          for your home or business.
        </p>

        <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-7 py-3.5 font-semibold text-green-800 transition hover:bg-green-50"
          >
            <MessageCircle size={20} />
            Enquire on WhatsApp
          </a>

          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/50 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10"
          >
            Contact Us
            <ArrowRight size={19} />
          </Link>

        </div>

        <p className="mt-7 text-sm text-green-200">
          Energy Plan — A Trusted Partner for Sustainable Energy and a Better Future.
        </p>
      </div>
    </section>
  );
}
