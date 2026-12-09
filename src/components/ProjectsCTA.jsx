
import { ArrowRight, MessageCircle, Leaf } from "lucide-react";
import { Link } from "react-router-dom";

const ProjectsCTA = () => {
  const message =
    "Hello Energy Plan, I would like to discuss a sustainable project. Please share more details.";

  const whatsappLink = `https://wa.me/919162313786?text=${encodeURIComponent(
    message
  )}`;

  return (
    <section className="relative overflow-hidden bg-green-700 py-20">
      {/* Background Decoration */}
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-green-600 opacity-40 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-green-500 opacity-30 blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white/15 text-white">
          <Leaf size={32} />
        </div>

        <span className="font-semibold uppercase tracking-widest text-green-100">
          Let's Build Something Sustainable
        </span>

        <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
          Have a Project in Mind?
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-green-50 sm:text-lg">
          Whether you are planning a solar installation, water treatment
          system, or organic gardening project, let's discuss how we can
          support your goals.
        </p>

        <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-7 py-3.5 font-semibold text-green-700 transition hover:bg-green-50"
          >
            <MessageCircle size={20} />
            Discuss Your Project
          </a>

          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/70 px-7 py-3.5 font-semibold text-white transition hover:bg-white hover:text-green-700"
          >
            Contact Us
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProjectsCTA;