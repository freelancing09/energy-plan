

import {
  Wallet,
  Leaf,
  ShieldCheck,
  Sun,
  TrendingUp,
  Settings,
} from "lucide-react";

const benefits = [
  {
    icon: Wallet,
    title: "Lower Electricity Bills",
    description:
      "Generate your own electricity and potentially reduce your dependence on grid power.",
  },
  {
    icon: Leaf,
    title: "Environment Friendly",
    description:
      "Use clean, renewable energy and help reduce greenhouse gas emissions.",
  },
  {
    icon: ShieldCheck,
    title: "Energy Independence",
    description:
      "Reduce your exposure to changing electricity tariffs and grid supply interruptions.",
  },
  {
    icon: Sun,
    title: "Renewable Energy Source",
    description:
      "Harness sunlight, a naturally available energy source, to generate electricity.",
  },
  {
    icon: TrendingUp,
    title: "Long-Term Value",
    description:
      "A properly designed solar installation can provide value over its operating lifetime.",
  },
  {
    icon: Settings,
    title: "Flexible Solutions",
    description:
      "Choose a solar setup according to your property's space and energy requirements.",
  },
];

export default function SolarBenefits() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="font-semibold uppercase tracking-wider text-green-600">
            Why Choose Solar?
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Benefits of Switching to Solar Energy
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Solar energy can help households and businesses move towards
            cleaner power while managing their long-term energy needs.
          </p>
        </div>

        {/* Benefits grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.title}
                className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-green-100 text-green-700 transition group-hover:bg-green-600 group-hover:text-white">
                  <Icon size={27} />
                </div>

                <h3 className="mt-6 text-xl font-bold text-slate-900">
                  {benefit.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
