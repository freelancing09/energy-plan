

import { Link } from "react-router-dom";
import {
  Sun,
  ArrowRight,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";

export default function SolarHero() {
  const whatsappLink =
    "https://wa.me/919162313786?text=" +
    encodeURIComponent(
      "Hello Energy Plan, I am interested in your solar energy solutions."
    );

  return (
    <section className="relative min-h-[620px] flex items-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=2000&q=85')",
        }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-slate-950/65" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 w-full">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-orange-500/20 text-orange-300 border border-orange-400/30 rounded-full px-4 py-2 mb-6">
            <Sun size={18} />
            <span className="text-sm font-semibold">
              Clean Energy for a Better Tomorrow
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Power Your Home and Business with{" "}
            <span className="text-orange-400">Solar Energy</span>
          </h1>

          <p className="mt-6 text-lg text-slate-200 leading-relaxed max-w-2xl">
            Discover sustainable solar solutions designed for homes,
            businesses, and industries. Take a step towards cleaner energy
            and a more sustainable future with Energy Plan.
          </p>

          {/* Benefits */}
          <div className="flex flex-wrap gap-x-6 gap-y-3 mt-8">
            {[
              "Residential Solar Solutions",
              "Commercial Solar Systems",
              "Customized Installations",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-white text-sm"
              >
                <CheckCircle2 size={18} className="text-green-400" />
                {item}
              </div>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-sky-500 hover:bg-[#13d54afa] text-white font-semibold px-7 py-4 rounded-lg transition duration-300"
            >
              <MessageCircle size={20} />
              Get Solar Consultation
            </a>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-[#a5eea54b] border border-white/60 hover:bg-white hover:text-slate-900 text-white font-semibold px-7 py-4 rounded-lg transition duration-300"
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
