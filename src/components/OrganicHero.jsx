

import { ArrowRight, MessageCircle, Sprout } from "lucide-react";
import { Link } from "react-router-dom";

export default function OrganicHero() {
  const message =
    "Hello Energy Plan, I am interested in your organic food and gardening solutions. Please share more details.";

  const whatsappLink = `https://wa.me/919162313786?text=${encodeURIComponent(
    message
  )}`;

  return (
    <section className="relative flex min-h-150 items-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://bountifulearth.blog/wp-content/uploads/2025/04/how-to-grow-organic-vegetables-1024x683.png')",
        }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-green-300/40 bg-green-500/20 px-4 py-2 text-sm font-semibold text-green-200">
            <Sprout size={17} />
            Grow Naturally. Live Sustainably.
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Fresh Organic Living for a
            <span className="block text-green-400">
              Healthier Tomorrow
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-gray-200 sm:text-lg">
            Explore organic food and sustainable gardening solutions
            with Energy Plan. Discover a more natural approach to
            everyday living.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-7 py-3.5 font-semibold text-white transition hover:bg-green-700"
            >
              <MessageCircle size={20} />
              Enquire on WhatsApp
            </a>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#9ec2a450] border border-white px-7 py-3.5 font-semibold text-white transition hover:bg-white hover:text-slate-900"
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
