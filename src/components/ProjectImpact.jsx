

import {
  Sun,
  Droplets,
  Sprout,
  Recycle,
} from "lucide-react";

const impacts = [
  {
    icon: Sun,
    title: "Clean Energy",
    subtitle: "Solar Solutions",
    description:
      "Support the adoption of renewable energy through suitable solar installations.",
    color: "bg-orange-100 text-orange-600",
  },
  {
    icon: Droplets,
    title: "Water Management",
    subtitle: "Water Solutions",
    description:
      "Encourage responsible water use through appropriate treatment and management systems.",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: Sprout,
    title: "Greener Spaces",
    subtitle: "Organic Gardening",
    description:
      "Promote sustainable growing practices for homes, gardens, and suitable outdoor spaces.",
    color: "bg-green-100 text-green-600",
  },
  {
    icon: Recycle,
    title: "Sustainable Habits",
    subtitle: "Responsible Living",
    description:
      "Help people explore practical ways to use resources more thoughtfully.",
    color: "bg-teal-100 text-teal-600",
  },
];

export default function ProjectImpact() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="font-semibold uppercase tracking-wider text-green-700">
            Our Sustainable Approach
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Creating Impact Through Better Solutions
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Every project offers an opportunity to encourage cleaner
            energy, responsible water management, and greener living.
          </p>
        </div>

        {/* Impact cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {impacts.map((impact) => {
            const Icon = impact.icon;

            return (
              <div
                key={impact.title}
                className="rounded-2xl border border-slate-100 bg-slate-50 p-7 transition duration-300 hover:-translate-y-2 hover:bg-white hover:shadow-lg"
              >
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-xl ${impact.color}`}
                >
                  <Icon size={28} />
                </div>

                <p className="mt-6 text-sm font-semibold uppercase tracking-wide text-green-700">
                  {impact.subtitle}
                </p>

                <h3 className="mt-2 text-xl font-bold text-slate-900">
                  {impact.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {impact.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
