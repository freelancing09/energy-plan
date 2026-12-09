

import {
  MessageSquare,
  Lightbulb,
  Palette,
  ClipboardCheck,
  Rocket,
} from "lucide-react";

const processSteps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Understand Your Requirements",
    description:
      "We discuss your business, target audience, advertising goals and campaign requirements.",
    color: "bg-orange-100 text-orange-600",
  },
  {
    number: "02",
    icon: Lightbulb,
    title: "Plan Your Campaign",
    description:
      "We identify suitable digital, outdoor or event promotion options based on your needs.",
    color: "bg-yellow-100 text-yellow-700",
  },
  {
    number: "03",
    icon: Palette,
    title: "Creative Preparation",
    description:
      "We prepare advertising creatives, promotional materials and branding concepts for your approval.",
    color: "bg-purple-100 text-purple-600",
  },
  {
    number: "04",
    icon: ClipboardCheck,
    title: "Production & Coordination",
    description:
      "We coordinate the agreed production, printing, installation or event branding activities.",
    color: "bg-sky-100 text-sky-600",
  },
  {
    number: "05",
    icon: Rocket,
    title: "Campaign Delivery",
    description:
      "We complete the agreed work and hand over the promotional materials or campaign deliverables.",
    color: "bg-green-100 text-green-600",
  },
];

function AdvertisingProcess() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-700">
            How We Work
          </span>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            From Your Idea to Brand Promotion
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            A clear and collaborative process helps us understand your
            goals and deliver advertising solutions that match your
            requirements.
          </p>
        </div>

        {/* Process timeline */}
        <div className="relative mt-16">

          {/* Connecting line - desktop */}
          <div className="absolute left-0 right-0 top-8 hidden h-0.5 bg-slate-200 lg:block" />

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {processSteps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="group relative flex flex-col items-center text-center"
                >
                  {/* Icon */}
                  <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border-4 border-white bg-white shadow-lg transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-xl">
                    <div
                      className={`flex h-full w-full items-center justify-center rounded-xl ${step.color}`}
                    >
                      <Icon size={27} />
                    </div>
                  </div>

                  {/* Step number */}
                  <span className="mt-5 text-sm font-bold tracking-widest text-orange-600">
                    STEP {step.number}
                  </span>

                  {/* Title */}
                  <h3 className="mt-3 text-lg font-bold leading-7 text-slate-900">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom message */}
        <div className="mt-16 rounded-3xl bg-slate-950 px-7 py-10 text-center text-white sm:px-12">
          <h3 className="text-2xl font-bold sm:text-3xl">
            Have an Advertising Idea?
          </h3>

          <p className="mx-auto mt-3 max-w-2xl leading-7 text-slate-300">
            Tell us what you want to promote. We can discuss the
            requirements and plan the next steps together.
          </p>

          <a
            href="/contact#enquiry-form"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 font-semibold text-white transition hover:bg-orange-600"
          >
            Start Your Enquiry
          </a>
        </div>

      </div>
    </section>
  );
}

export default AdvertisingProcess;
