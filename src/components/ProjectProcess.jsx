

import {
  MessageCircle,
  ClipboardCheck,
  Lightbulb,
  Wrench,
  CheckCircle2,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Understand Requirements",
    description:
      "We begin by understanding your needs, expectations, budget, and the challenges you want to solve.",
    icon: MessageCircle,
  },
  {
    number: "02",
    title: "Site Assessment",
    description:
      "We assess the site and relevant conditions to understand the requirements before recommending a solution.",
    icon: ClipboardCheck,
  },
  {
    number: "03",
    title: "Solution Planning",
    description:
      "We prepare a suitable solution based on your requirements, available space, and project objectives.",
    icon: Lightbulb,
  },
  {
    number: "04",
    title: "Implementation",
    description:
      "The agreed solution is implemented with attention to installation quality and project requirements.",
    icon: Wrench,
  },
  {
    number: "05",
    title: "Testing & Handover",
    description:
      "The completed work is checked, explained, and handed over with relevant usage guidance.",
    icon: CheckCircle2,
  },
];

export default function ProjectProcess() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="font-semibold uppercase tracking-wider text-green-600">
            How We Work
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            From Planning to Successful Implementation
          </h2>

          <p className="mt-4 text-slate-600">
            A structured approach helps us understand your needs, plan the
            right solution, and work towards a reliable outcome.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="relative rounded-2xl border border-slate-200 bg-slate-50 p-6 transition duration-300 hover:-translate-y-2 hover:border-green-300 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-green-600">
                    {step.number}
                  </span>

                  <div className="rounded-xl bg-green-100 p-3 text-green-700">
                    <Icon size={25} />
                  </div>
                </div>

                <h3 className="mt-6 text-lg font-bold text-slate-900">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
