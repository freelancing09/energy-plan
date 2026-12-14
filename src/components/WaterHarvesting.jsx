

import {
  CloudRain,
  Waves,
  Droplets,
  Recycle,
  CheckCircle2,
} from "lucide-react";

const harvestingSolutions = [
  {
    icon: CloudRain,
    title: "Rainwater Collection",
    description:
      "Collect rainwater from rooftops and suitable surfaces using properly designed collection systems.",
    benefits: [
      "Capture rainwater",
      "Reduce surface runoff",
      "Support water conservation",
    ],
  },
  {
    icon: Waves,
    title: "Rainwater Storage",
    description:
      "Store collected rainwater in suitable tanks or storage structures for appropriate future use.",
    benefits: [
      "Store harvested rainwater",
      "Plan for non-potable uses",
      "Manage seasonal availability",
    ],
  },
  {
    icon: Droplets,
    title: "Groundwater Recharge",
    description:
      "Explore suitable recharge structures that help direct rainwater into the ground where site conditions permit.",
    benefits: [
      "Support groundwater recharge",
      "Manage rainwater runoff",
      "Consider local soil conditions",
    ],
  },
  {
    icon: Recycle,
    title: "Water Reuse & Management",
    description:
      "Explore ways to manage and reuse suitable treated water for selected non-drinking applications.",
    benefits: [
      "Reduce unnecessary water waste",
      "Support efficient water use",
      "Plan reuse systems",
    ],
  },
];

export default function WaterHarvesting() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="font-semibold uppercase tracking-wider text-sky-600">
            Sustainable Water Management
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Make Every Drop Count
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Responsible water management helps conserve valuable resources.
            Explore rainwater harvesting and water reuse concepts for
            residential and commercial properties.
          </p>
        </div>

        {/* Image and content */}
        <div className="grid items-center gap-12 lg:grid-cols-2">


        <div className="group relative">

          {/* Main nature image */}
          <div className="relative h-95 overflow-hidden rounded-3xl shadow-2xl sm:h-117.5">
            <img
              src="https://www.adaptation-undp.org/sites/default/files/styles/webp/public/news/AFCIA_086_India_SPARC_Waterbody.jpg.webp?itok=-NhyjdwK"
              alt="Natural waterfall surrounded by greenery"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />

            {/* Image overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-emerald-950/80 via-transparent to-transparent" />

            <div className="absolute bottom-7 left-7 right-7">
              <span className="rounded-full border border-white/30 bg-white/15 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md">
                SUSTAINABLE WATER MANAGEMENT
              </span>

              <h3 className="mt-4 max-w-sm text-2xl font-bold text-white sm:text-3xl">
                Protect Every Drop. Preserve Our Future.
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-200">
                Responsible water conservation starts with smarter water management.
              </p>
            </div>
          </div>

          {/* Floating nature image */}
          <div className="absolute -bottom-7 -right-3 w-36 overflow-hidden rounded-2xl border-4 border-white shadow-xl sm:-right-6 sm:w-48">
            <img
              src="https://chunkewatertreatment.com/wp-content/uploads/2022/09/ro-water-treatment-machine-2-e1672103820463.jpg"
              alt="Green natural landscape"
              className="h-28 w-full object-cover sm:h-36"
            />
          </div>

          {/* Decorative background */}
          <div className="absolute -left-4 -top-4 -z-10 h-32 w-32 rounded-full bg-sky-200/60 blur-3xl" />

        </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {harvestingSolutions.map((solution) => {
              const Icon = solution.icon;

              return (
                <div
                  key={solution.title}
                  className="rounded-xl border border-slate-200 bg-sky-50 p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-sky-100 text-sky-700">
                    <Icon size={25} />
                  </div>

                  <h3 className="mt-4 font-bold text-slate-900">
                    {solution.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {solution.description}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {solution.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-2 text-xs text-slate-600"
                      >
                        <CheckCircle2
                          size={15}
                          className="mt-0.5 shrink-0 text-green-600"
                        />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom note */}
        <div className="mt-12 rounded-2xl bg-sky-900 p-7 text-center sm:p-10">
          <h3 className="text-2xl font-bold text-white">
            Planning a Water Conservation Project?
          </h3>

          <p className="mx-auto mt-3 max-w-2xl leading-7 text-sky-100">
            Discuss your property, water requirements and available space
            with our team to explore suitable water management options.
          </p>
        </div>

      </div>
    </section>
  );
}
