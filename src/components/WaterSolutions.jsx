

import {
  Home,
  Building2,
  Factory,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const solutions = [
  {
    icon: Home,
    title: "Residential Water Solutions",
    description:
      "Explore water purification and treatment options designed to improve water quality for everyday household needs.",
    features: [
      "Domestic water purification",
      "Drinking water treatment",
      "Water quality assessment",
      "Customized household solutions",
    ],
    color: "blue",
    bgColor: "bg-blue-50",
  },
  {
    icon: Building2,
    title: "Commercial Water Solutions",
    description:
      "Water treatment options for offices, hotels, institutions and other commercial establishments.",
    features: [
      "Commercial water purification",
      "Water filtration systems",
      "Usage-based system planning",
      "Maintenance guidance",
    ],
    color: "cyan",
    bgColor: "bg-cyan-50",
  },
  {
    icon: Factory,
    title: "Industrial Water Solutions",
    description:
      "Explore water treatment systems planned around industrial water requirements and operational needs.",
    features: [
      "Industrial water treatment",
      "Process water management",
      "Water filtration solutions",
      "Customized capacity planning",
    ],
    color: "green",
    bgColor: "bg-green-50",
  },
];

export default function WaterSolutions() {
  return (
    <section className="py-20 bg-linear-to-r from-blue-50 via-cyan-50 to-green-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="font-semibold uppercase tracking-wider text-sky-600">
            Our Water Solutions
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Water Treatment Solutions for Every Need
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            From homes to large facilities, explore water management and
            purification solutions suited to different requirements.
          </p>
        </div>

        {/* Solution cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((solution) => {
            const Icon = solution.icon;

            const colorClasses = {
              blue: "bg-blue-100 text-blue-600",
              cyan: "bg-cyan-100 text-cyan-600",
              green: "bg-green-100 text-green-600",
            };

            return (
              <div
                key={solution.title}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-xl ${colorClasses[solution.color]}`}
                >
                  <Icon size={28} />
                </div>

                <h3 className="mt-6 text-xl font-bold text-slate-900">
                  {solution.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {solution.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {solution.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-slate-700"
                    >
                      <CheckCircle2
                        size={18}
                        className="mt-0.5 shrink-0 text-green-600"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/contact"
                  className="mt-8 inline-flex items-center gap-2 font-semibold text-sky-700 transition hover:text-sky-900"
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
