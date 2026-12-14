

import {
  Droplets,
  Filter,
  Waves,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

const purificationSystems = [
  {
    icon: Droplets,
    title: "Reverse Osmosis (RO)",
     image: "/images/water/ro-system.jpeg",
    description:
      "RO systems use a semi-permeable membrane to reduce dissolved salts and various impurities in water.",
    applications: ["Drinking water", "High TDS water", "Suitable household and commercial setups"],
  },
  {
    icon: Filter,
    image: "/images/water/uv-water-system.jpeg",
    title: "UV Water Purification",
    description:
      "UV technology uses ultraviolet light to inactivate many microorganisms in water.",
    applications: ["Microbial treatment", "Drinking water systems", "Pre-filtered water supplies"],
  },
  {
    icon: Waves,
    image: "/images/water/water-filteration.jpeg",
    title: "Water Filtration",
    description:
      "Filtration systems use suitable filter media to remove suspended particles and other targeted impurities.",
    applications: ["Sediment removal", "Pre-treatment", "General water filtration"],
  },
  {
    icon: ShieldCheck,
    image: "/images/water/multi-stage-system.jpeg",
    title: "Multi-Stage Purification",
    description:
      "Multiple treatment stages can be combined according to the source water quality and intended use.",
    applications: ["Customized purification", "Residential applications", "Commercial applications"],
  },
];

export default function WaterPurification() {
  return (
    <section className="bg-sky-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="font-semibold uppercase tracking-wider text-sky-700">
            Water Purification Technologies
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Explore Different Water Purification Systems
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Different water sources require different treatment methods.
            Explore common technologies used to improve water quality.
          </p>
        </div>

        {/* Technology cards */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {purificationSystems.map((system) => {
            const Icon = system.icon;

            return (
              <div
                key={system.title}
                className="rounded-2xl border border-sky-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <img
                  src={system.image}
                  alt={system.title}
                  className="mb-5 h-44 w-full rounded-xl object-cover"
                />
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                  <Icon size={28} />
                </div>

                <h3 className="mt-6 text-xl font-bold text-slate-900">
                  {system.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {system.description}
                </p>

                <div className="mt-6 border-t border-slate-100 pt-5">
                  <h4 className="mb-4 text-sm font-semibold text-slate-800">
                    Common Applications
                  </h4>

                  <ul className="space-y-3">
                    {system.applications.map((application) => (
                      <li
                        key={application}
                        className="flex items-start gap-2 text-sm text-slate-600"
                      >
                        <CheckCircle2
                          size={17}
                          className="mt-0.5 shrink-0 text-green-600"
                        />
                        {application}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Information note */}
        <div className="mt-10 rounded-xl border border-sky-200 bg-white p-5">
          <p className="text-sm leading-7 text-slate-600">
            <strong className="text-slate-900">Important:</strong> The right
            purification system depends on water testing, source quality and
            intended use. No single technology removes every type of
            contaminant.
          </p>
        </div>

      </div>
    </section>
  );
}
