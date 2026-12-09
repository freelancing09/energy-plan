

import {
  MessageCircle,
  FlaskConical,
  ClipboardList,
  Wrench,
  Headset,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Initial Consultation",
    description:
      "Understand your water source, usage requirements and the problem you want to solve.",
  },
  {
    number: "02",
    icon: FlaskConical,
    title: "Water Quality Assessment",
    description:
      "Assess relevant water quality parameters and identify the treatment requirements.",
  },
  {
    number: "03",
    icon: ClipboardList,
    title: "Solution Planning",
    description:
      "Prepare a suitable treatment proposal based on water quality, capacity and intended use.",
  },
  {
    number: "04",
    icon: Wrench,
    title: "Installation & Testing",
    description:
      "Install the agreed system and perform appropriate checks before handing it over.",
  },
  {
    number: "05",
    icon: Headset,
    title: "Support & Maintenance",
    description:
      "Receive operating guidance and discuss maintenance requirements for your system.",
  },
];

export default function WaterProcess() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="font-semibold uppercase tracking-wider text-sky-700">
            How We Work
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Our Water Treatment Process
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            A structured approach to understanding your water requirements
            and exploring the right treatment solution.
          </p>
        </div>

        {/* Process cards */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="rounded-2xl border border-slate-200 bg-sky-50 p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                    <Icon size={24} />
                  </div>

                  <span className="text-3xl font-extrabold text-sky-200">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-bold text-slate-900">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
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
