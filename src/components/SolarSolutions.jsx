

import { Home, Building2, CheckCircle2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const solutions = [
  {
    icon: Home,
    title: "Residential Solar Solutions",
    description:
      "Reduce your electricity bills and make your home more energy-efficient with customized rooftop solar systems.",
    features: [
      "Rooftop solar panel installation",
      "On-grid and off-grid solutions",
      "Battery backup options",
      "Customized system capacity",
    ],
    color: "green",
  },
  {
    icon: Building2,
    title: "Commercial & Industrial Solar",
    description:
      "Power your business operations with scalable solar solutions designed to reduce energy costs and support sustainability.",
    features: [
      "Commercial rooftop solar systems",
      "Industrial solar installations",
      "Customized capacity planning",
      "Long-term energy cost savings",
    ],
    color: "blue",
  },
];

export default function SolarSolutions() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="font-semibold uppercase tracking-wider text-green-600">
            Our Solar Solutions
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Solar Power Designed Around Your Needs
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Whether you are powering a home, business, or industrial facility,
            we help you explore solar solutions that match your energy needs.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {solutions.map((solution) => {
            const Icon = solution.icon;
            const isGreen = solution.color === "green";

            return (
              <div
                key={solution.title}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-9"
              >
                <div
                  className={`mb-6 flex h-14 w-14 items-center justify-center rounded-xl ${
                    isGreen
                      ? "bg-green-100 text-green-600"
                      : "bg-blue-100 text-blue-600"
                  }`}
                >
                  <Icon size={28} />
                </div>

                <h3 className="text-2xl font-bold text-slate-900">
                  {solution.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {solution.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {solution.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-slate-700"
                    >
                      <CheckCircle2
                        size={19}
                        className="mt-0.5 shrink-0 text-green-600"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/contact"
                  className={`mt-8 inline-flex items-center gap-2 font-semibold transition ${
                    isGreen
                      ? "text-green-700 hover:text-green-800"
                      : "text-blue-700 hover:text-blue-800"
                  }`}
                >
                  Discuss Your Requirements
                  <ArrowRight size={18} />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
