

import {
  Heart,
  Leaf,
  Sprout,
  Apple,
  Recycle,
  Sun,
} from "lucide-react";

const benefits = [
  {
    icon: Heart,
    title: "Health-Conscious Choices",
    description:
      "Explore food choices that fit a balanced lifestyle and encourage mindful eating.",
  },
  {
    icon: Leaf,
    title: "Natural Growing Practices",
    description:
      "Learn about growing methods that focus on responsible use of natural resources.",
  },
  {
    icon: Sprout,
    title: "Grow Your Own Food",
    description:
      "Discover how to grow vegetables and herbs at home, even in limited spaces.",
  },
  {
    icon: Apple,
    title: "Fresh Food Awareness",
    description:
      "Understand seasonal produce and make informed decisions about the food you consume.",
  },
  {
    icon: Recycle,
    title: "Reduce Food Waste",
    description:
      "Use composting and thoughtful food management to reduce household organic waste.",
  },
  {
    icon: Sun,
    title: "Sustainable Living",
    description:
      "Build everyday habits that encourage greener homes and more responsible consumption.",
  },
];

export default function OrganicBenefits() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="font-semibold uppercase tracking-wider text-green-700">
            Why Choose Organic?
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Benefits of Organic Living
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Small changes in food choices and gardening habits can
            encourage a more sustainable lifestyle.
          </p>
        </div>

        {/* Benefits grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.title}
                className="group rounded-2xl border border-green-100 bg-green-50/50 p-7 transition duration-300 hover:-translate-y-1 hover:border-green-300 hover:bg-white hover:shadow-lg"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-green-100 text-green-700 transition group-hover:bg-green-600 group-hover:text-white">
                  <Icon size={27} />
                </div>

                <h3 className="text-xl font-bold text-slate-900">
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
