
import { ArrowRight, Mail, Leaf } from "lucide-react";

const ContactCTA = () => {
  return (
    <section className="relative overflow-hidden bg-green-700 py-20">
      {/* Background Decorations */}
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-green-500 opacity-30 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-green-600 opacity-40 blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">

        {/* Icon */}
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white/15 text-white">
          <Leaf size={32} />
        </div>

        <span className="font-semibold uppercase tracking-widest text-green-100">
          Start Your Journey
        </span>

        <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
          Let's Create a Greener Future Together
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-green-50 sm:text-lg">
          Have a question or planning a sustainable project?
          Share your requirements with us. We'd be happy to
          understand your needs and explore suitable solutions.
        </p>

        {/* CTA Button */}
        <a
          href="#enquiry-form"
          className="mt-9 inline-flex items-center justify-center gap-2 rounded-lg bg-white px-8 py-4 font-semibold text-green-700 shadow-lg transition hover:-translate-y-1 hover:bg-green-50"
        >
          <Mail size={20} />
          Submit an Enquiry
          <ArrowRight size={20} />
        </a>

        <p className="mt-5 text-sm text-green-100">
          We look forward to hearing from you.
        </p>

      </div>
    </section>
  );
};

export default ContactCTA;