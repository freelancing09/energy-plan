

import {
  MessageCircle,
  ClipboardCheck,
  FileCheck,
  Wrench,
  Headset,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Initial Consultation",
    description:
      "Contact our team and share your electricity requirements, property details and expectations.",
  },
  {
    number: "02",
    icon: ClipboardCheck,
    title: "Site Assessment",
    description:
      "Assess the available installation space, energy consumption and suitability of the location.",
  },
  {
    number: "03",
    icon: FileCheck,
    title: "Customized Proposal",
    description:
      "Review a proposed solar setup, estimated capacity, equipment specifications and project cost.",
  },
  {
    number: "04",
    icon: Wrench,
    title: "Installation & Setup",
    description:
      "Proceed with the agreed installation, electrical connections and system checks.",
  },
  {
    number: "05",
    icon: Headset,
    title: "Support & Guidance",
    description:
      "Receive guidance on system operation, maintenance and support after installation.",
  },
];

export default function SolarInstallationProcess() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="font-semibold uppercase tracking-wider text-green-600">
            How It Works
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Our Solar Installation Process
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            A clear step-by-step process to help you move towards solar energy
            with confidence.
          </p>
        </div>

        {/* Process steps */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div key={step.number} className="relative">
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">

                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-700">
                      <Icon size={24} />
                    </div>

                    <span className="text-3xl font-extrabold text-green-100">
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
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
