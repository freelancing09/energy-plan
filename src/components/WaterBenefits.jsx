

import {
  ShieldCheck,
  HeartPulse,
  Droplets,
  Leaf,
  Wallet,
  Settings,
} from "lucide-react";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Improved Water Quality",
    description:
      "Suitable treatment systems can reduce targeted impurities and improve water quality for intended uses.",
  },
  {
    icon: HeartPulse,
    title: "Safer Drinking Water",
    description:
      "Appropriate purification and disinfection can help make water safer for drinking when properly designed and maintained.",
  },
  {
    icon: Droplets,
    title: "Better Water Management",
    description:
      "Monitor and manage water use more effectively through suitable treatment and storage solutions.",
  },
  {
    icon: Leaf,
    title: "Environmental Responsibility",
    description:
      "Responsible water use and suitable reuse practices can help reduce unnecessary freshwater consumption.",
  },
  {
    icon: Wallet,
    title: "Potential Cost Savings",
    description:
      "Efficient water management may help reduce water wastage and avoid unnecessary operating expenses.",
  },
  {
    icon: Settings,
    title: "Customized Treatment",
    description:
      "Select treatment methods according to water test results, source quality and intended application.",
  },
];

export default function WaterBenefits() {
  return (
    <section className="bg-sky-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="font-semibold uppercase tracking-wider text-sky-700">
            Why Water Treatment Matters
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Benefits of Better Water Management
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            The right water treatment approach can support water quality,
            efficient resource use and more responsible water management.
          </p>
        </div>

        {/* Benefits grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.title}
                className="group rounded-2xl border border-sky-100 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-sky-100 text-sky-700 transition group-hover:bg-sky-600 group-hover:text-white">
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
