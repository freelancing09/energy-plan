

import {
  Sprout,
  Recycle,
  Droplets,
  Flower2,
} from "lucide-react";

const methods = [
  {
    icon: Sprout,
    number: "01",
    title: "Organic Soil Preparation",
    description:
      "Prepare healthy growing spaces by improving soil structure and using suitable organic matter.",
    points: [
      "Soil preparation",
      "Organic matter",
      "Healthy growing conditions",
    ],
  },
  {
    icon: Recycle,
    number: "02",
    title: "Composting & Natural Fertilizers",
    description:
      "Reuse suitable organic waste to create compost that can support soil improvement and gardening.",
    points: [
      "Kitchen waste composting",
      "Compost management",
      "Responsible nutrient use",
    ],
  },
  {
    icon: Droplets,
    number: "03",
    title: "Water-Efficient Gardening",
    description:
      "Use thoughtful watering practices to manage water consumption in home gardens and growing spaces.",
    points: [
      "Watering schedules",
      "Drip irrigation options",
      "Water conservation",
    ],
  },
  {
    icon: Flower2,
    number: "04",
    title: "Home & Kitchen Gardening",
    description:
      "Grow herbs, vegetables, and suitable plants in balconies, terraces, backyards, or garden beds.",
    points: [
      "Container gardening",
      "Seasonal vegetables",
      "Small-space gardening",
    ],
  },
];

export default function OrganicMethods() {
  return (
    <section className="bg-green-50/60 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="font-semibold uppercase tracking-wider text-green-700">
            Grow Sustainably
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Organic Farming & Gardening Methods
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Explore practical approaches to growing plants, improving
            soil, and using natural resources responsibly.
          </p>
        </div>

        {/* Methods grid */}
        <div className="grid gap-7 sm:grid-cols-2">
          {methods.map((method) => {
            const Icon = method.icon;

            return (
              <div
                key={method.number}
                className="rounded-2xl border border-green-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-9"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-green-100 text-green-700">
                    <Icon size={28} />
                  </div>

                  <span className="text-3xl font-bold text-green-100">
                    {method.number}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold text-slate-900">
                  {method.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {method.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {method.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-3 text-sm text-slate-600"
                    >
                      <span className="h-2 w-2 rounded-full bg-green-600" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
