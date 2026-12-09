
import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle, Leaf } from "lucide-react";
import ContactInfo from "../components/ContactInfo";
import ContactForm from "../components/ContactForm";
import ContactLocation from "../components/ContactLocation";
import ContactWhyUs from "../components/ContactWhyUs";
import ContactCTA from "../components/ContactCTA";


const Contact = () => {
  const message =
    "Hello Energy Plan, I would like to enquire about your sustainable solutions.";

  const whatsappLink = `https://wa.me/919162313786?text=${encodeURIComponent(
    message
  )}`;

  return (
    <>

    <section className="relative flex min-h-[75vh] items-center overflow-hidden bg-slate-900">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1920&q=80')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-linear-to-r from-slate-950/90 via-slate-900/75 to-slate-900/40" />

      {/* Content */}
      <div className="relative mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="max-w-3xl">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-400/30 bg-green-400/10 px-4 py-2 text-sm font-medium text-green-300">
            <Leaf size={16} />
            Let's Connect
          </div>

          <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Let's Build a
            <span className="block text-green-400">
              Sustainable Future
            </span>
            Together.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
            Have questions about solar energy, water treatment,
            or organic solutions? We're here to help you find
            the right solution for your needs.
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-7 py-3.5 font-semibold text-white transition hover:bg-green-700"
            >
              <MessageCircle size={20} />
              Chat on WhatsApp
            </a>

            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/40 px-7 py-3.5 font-semibold text-white transition hover:bg-white hover:text-slate-900"
            >
              Explore Our Services
              <ArrowRight size={20} />
            </Link>
          </div>

        </div>
      </div>
    </section>
    
    <ContactForm />
    <ContactInfo />
    <ContactLocation />
    <ContactWhyUs />
    <ContactCTA />
  </>
  );
};

export default Contact;