
import {
  Leaf,
  ShieldCheck,
  Lightbulb,
  Users,
  HeartHandshake,
  Target,
} from "lucide-react";

const reasons = [
  {
    icon: Leaf,
    title: "Sustainable Solutions",
    description:
      "We focus on solutions that support environmental responsibility and more sustainable living.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Focus",
    description:
      "We prioritize dependable products and thoughtful solutions suited to customer requirements.",
  },
  {
    icon: Lightbulb,
    title: "Customized Approach",
    description:
      "Every project has different needs. We aim to recommend solutions based on your goals.",
  },
  {
    icon: Users,
    title: "Multiple Solutions",
    description:
      "Explore solar energy, water treatment, and organic solutions through one service provider.",
  },
  {
    icon: HeartHandshake,
    title: "Customer Commitment",
    description:
      "We aim to provide clear communication and support throughout your enquiry and project journey.",
  },
  {
    icon: Target,
    title: "Practical Planning",
    description:
      "Our approach focuses on understanding your needs before suggesting a suitable solution.",
  },
];

const ContactWhyUs = () => {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="font-semibold uppercase tracking-wider text-green-600">
            Why Energy Plan
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            A Partner for Your Sustainable Journey
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            We bring multiple eco-friendly solutions together
            to help you explore a greener and more sustainable future.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => {
            const Icon = reason.icon;

            return (
              <div
                key={reason.title}
                className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-lg"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-green-50 text-green-600 transition group-hover:bg-green-600 group-hover:text-white">
                  <Icon size={27} />
                </div>

                <h3 className="text-lg font-bold text-slate-900">
                  {reason.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default ContactWhyUs;