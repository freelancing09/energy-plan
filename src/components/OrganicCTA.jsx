

import {
  ArrowRight,
  MessageCircle,
  Sprout,
  Phone,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function OrganicCTA() {
  const message =
    "Hello Energy Plan, I am interested in your organic food and gardening solutions. Please share product details and availability.";

  const whatsappLink = `https://wa.me/919162313786?text=${encodeURIComponent(
    message
  )}`;

  return (
    <section className="relative overflow-hidden bg-green-700 py-20">
      {/* Decorative circles */}
      <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-white/10" />
      <div className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-green-500/40" />

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-green-100">
          <Sprout size={34} />
        </div>

        <span className="mt-6 inline-block font-semibold uppercase tracking-wider text-green-200">
          Start Your Sustainable Journey
        </span>

        <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
          Ready to Make Organic Living a Part of Your Life?
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-green-100 sm:text-lg">
          Connect with Energy Plan to explore organic food options,
          home gardening ideas, and sustainable growing solutions.
        </p>

        {/* Buttons */}
        <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-7 py-3.5 font-semibold text-green-800 shadow-lg transition hover:bg-green-50"
          >
            <MessageCircle size={20} />
            Enquire on WhatsApp
          </a>

          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/60 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10"
          >
            Contact Us
            <ArrowRight size={20} />
          </Link>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 text-sm text-green-100">
          <Phone size={16} />
          <span>+91 9162313786</span>
        </div>
      </div>
    </section>
  );
}
