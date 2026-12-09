
import {
  ClipboardCheck,
  Lightbulb,
  Wrench,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import { Link } from "react-router-dom";

const steps = [
  {
    number: "01",
    title: "On-Site Expert Assessment",
    description:
      "Our experts understand your requirements, inspect your location and evaluate your budget before recommending a solution.",

    icon: ClipboardCheck,

    features: [
      "Understand your requirements",
      "Location and site assessment",
      "Initial consultation",
    ],
  },

  {
    number: "02",
    title: "Customized Eco-Solution",
    description:
      "We design a practical and affordable solution based on your requirements, available resources and long-term goals.",

    icon: Lightbulb,

    features: [
      "Customized solution planning",
      "Budget-friendly recommendations",
      "Technical consultation",
    ],
  },

  {
    number: "03",
    title: "Installation & Ongoing Support",
    description:
      "Our team coordinates the installation and provides assistance to help your sustainable solution operate effectively.",

    icon: Wrench,

    features: [
      "Professional installation",
      "System guidance",
      "After-sales assistance",
    ],
  },
];

function HowWeWork() {
  return (
    <section className="overflow-hidden bg-slate-50 py-20">

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section heading */}
        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
            Our Process
          </span>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">

            From Planning to
            <span className="block text-green-700">
              a Greener Future
            </span>

          </h2>

          <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">

            Making sustainable living simple.
            Our straightforward process helps you move from
            your first enquiry to a customized eco-friendly solution.

          </p>

        </div>

        {/* Process steps */}
        <div className="relative mt-16">

          {/* Connecting line - desktop */}
          <div className="absolute left-[16.66%] right-[16.66%] top-10 hidden h-0.5 bg-green-200 lg:block" />

          <div className="relative grid gap-10 lg:grid-cols-3">

            {steps.map((step) => {

              const Icon = step.icon;

              return (
                <article
                  key={step.number}
                  className="relative flex flex-col items-center text-center"
                >

                  {/* Number and icon */}
                  <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-white bg-green-700 text-white shadow-lg shadow-green-700/20">

                    <Icon size={32} />

                  </div>

                  {/* Step number */}
                  <span className="mt-5 text-sm font-bold tracking-widest text-orange-600">
                    STEP {step.number}
                  </span>

                  {/* Title */}
                  <h3 className="mt-3 max-w-xs text-xl font-bold text-slate-900">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-4 max-w-sm text-sm leading-7 text-slate-600">
                    {step.description}
                  </p>

                  {/* Features */}
                  <div className="mt-6 w-full max-w-xs rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm">

                    <ul className="space-y-3">

                      {step.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-sm text-slate-600"
                        >

                          <CheckCircle2
                            size={17}
                            className="mt-0.5 shrink-0 text-green-600"
                          />

                          {feature}

                        </li>
                      ))}

                    </ul>

                  </div>

                </article>
              );
            })}

          </div>

        </div>

        {/* Bottom CTA */}
        <div className="mt-16 rounded-3xl bg-green-800 px-6 py-10 text-center sm:px-12">

          <h3 className="text-2xl font-bold text-white sm:text-3xl">

            Ready to Make a Sustainable Change?

          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-green-100 sm:text-base">

            Tell us what you need. Our team will help you explore
            the right sustainable solution for your home or business.

          </p>

          <a
            href="https://wa.me/919162313786?text=Hello%20Energy%20Plan%2C%20I%20would%20like%20to%20discuss%20a%20sustainable%20solution."
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-semibold text-green-800 transition hover:bg-green-50"
          >

            Get Started

            <ArrowRight size={18} />

          </a>

        </div>

      </div>

    </section>
  );
}

export default HowWeWork;