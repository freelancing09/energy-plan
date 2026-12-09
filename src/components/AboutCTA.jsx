

import {
  ArrowRight,
  MessageCircle,
  Leaf,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function AboutCTA() {
  const phoneNumber = "919162313786";

  const message = encodeURIComponent(
    "Hello Energy Plan, I would like to know more about your sustainable solutions."
  );

  const whatsappLink = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <section className="relative overflow-hidden bg-green-700 py-20">
      {/* Decorative circles */}
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10" />
      <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-black/10" />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">

        <div className="mx-auto inline-flex rounded-2xl bg-white/15 p-4 text-white">
          <Leaf size={32} />
        </div>

        <h2 className="mt-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
          Let's Build a Sustainable Future Together
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-green-50 sm:text-lg">
          Discover how Energy Plan can help you explore cleaner energy,
          responsible water management, and healthier organic living.
          Take the first step toward a greener tomorrow.
        </p>

        <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">

          <Link
            to="/solar"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 font-semibold text-green-700 transition hover:bg-green-50"
          >
            Explore Our Services
            <ArrowRight size={18} />
          </Link>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-green-700"
          >
            <MessageCircle size={20} />
            Contact Us
          </a>

        </div>
      </div>
    </section>
  );
}
