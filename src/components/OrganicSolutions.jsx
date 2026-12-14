

import {
  Apple,
  Sprout,
  Leaf,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const solutions = [
  {
    icon: Apple,
    title: "Organic Food Products",
    description:
      "Explore naturally grown food products and organic produce for everyday consumption.",
    features: [
      "Fresh seasonal produce",
      "Natural food choices",
      "Quality-focused sourcing",
    ],
    image: "/images/organic/organic.jpeg",
      // "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80",
  },
  {
    icon: Sprout,
    title: "Kitchen Gardening",
    description:
      "Discover ways to grow vegetables, herbs, and plants in your home or available outdoor space.",
    features: [
      "Home garden planning",
      "Vegetable and herb growing",
      "Space-conscious gardening",
    ],
    image: "/images/organic/organic1.jpeg",
      // "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=80",
  },
  {
    icon: Leaf,
    title: "Organic Farming",
    description:
      "Learn about sustainable farming approaches that support soil health and responsible cultivation.",
    features: [
      "Soil-conscious practices",
      "Responsible cultivation",
      "Sustainable growing methods",
    ],
    image: "/images/organic/organic farming.jpeg",
      // "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80",
  },
];

export default function OrganicSolutions() {
  return (
    <section className="bg-green-50/60 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="font-semibold uppercase tracking-wider text-green-700">
            What We Offer
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Our Organic Products & Solutions
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Discover organic food and gardening ideas that encourage
            healthier habits and a more sustainable lifestyle.
          </p>
        </div>

        {/* Solution cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((solution) => {
            const Icon = solution.icon;

            return (
              <div
                key={solution.title}
                className="group overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="h-56 overflow-hidden">
                  <img
                    src={solution.image}
                    alt={solution.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>

                <div className="p-7">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-700">
                    <Icon size={25} />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900">
                    {solution.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {solution.description}
                  </p>

                  <ul className="mt-5 space-y-3">
                    {solution.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm text-slate-600"
                      >
                        <Leaf
                          size={16}
                          className="mt-0.5 shrink-0 text-green-600"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/contact"
                    className="mt-7 inline-flex items-center gap-2 font-semibold text-green-700 transition hover:text-green-900"
                  >
                    Enquire Now
                    <ArrowUpRight size={18} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
