

import { MessageCircle, ArrowRight, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export default function WaterCTA() {
  const message =
    "Hello Energy Plan, I am interested in your water treatment and purification solutions. Please share more details.";

  const whatsappLink = `https://wa.me/919162313786?text=${encodeURIComponent(
    message
  )}`;

  return (
    <section className="relative overflow-hidden bg-blue-700 py-20">
      {/* Background decoration */}
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10" />
      <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-white/10" />

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <span className="inline-block rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-blue-100">
          Let's Make Every Drop Count
        </span>

        <h2 className="mt-6 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
          Looking for Reliable Water Solutions?
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-blue-100 sm:text-lg">
          Whether you need water purification, treatment systems, or
          rainwater harvesting, Energy Plan is ready to help you explore
          the right solution.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-7 py-3.5 font-semibold text-blue-700 shadow-lg transition hover:bg-blue-50"
          >
            <MessageCircle size={20} />
            Enquire on WhatsApp
          </a>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-lg border border-white/50 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10"
          >
            Contact Us
            <ArrowRight size={20} />
          </Link>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 text-sm text-blue-100">
          <Phone size={16} />
          <span>Call us: +91 9162313786</span>
        </div>
      </div>
    </section>
  );
}
