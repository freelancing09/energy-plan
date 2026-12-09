

import {
  Sun,
  BatteryCharging,
  Lightbulb,
  CheckCircle2,
  MessageCircle,
  PackageCheck,
} from "lucide-react";

const packageItems = [
  {
    icon: Sun,
    name: "1 Solar Panel",
    description: "Solar panel for converting sunlight into electricity.",
  },
  {
    icon: BatteryCharging,
    name: "1 Battery",
    description: "Battery storage for supported backup requirements.",
  },
  {
    icon: Lightbulb,
    name: "3 DC Mercury Bulbs",
    description: "Three DC bulbs for basic lighting needs.",
  },
];

export default function SolarPackageDetails() {
  const whatsappMessage =
    "Hello Energy Plan, I would like to know more about the ₹5,000 Starter Solar Kit.";

  const whatsappLink = `https://wa.me/919162313786?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <section className="bg-orange-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* Package information */}
          <div>
            <span className="font-semibold uppercase tracking-wider text-orange-600">
              Affordable Solar Package
            </span>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
              Get Started with Solar Energy
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Explore our Starter Solar Kit, designed for customers who want
              to take their first step towards solar energy.
            </p>

            <div className="mt-8 rounded-2xl border border-orange-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-medium text-slate-500">
                Starter Solar Kit
              </p>

              <div className="mt-2 flex flex-wrap items-end gap-2">
                <span className="text-4xl font-extrabold text-orange-600">
                  ₹5,000
                </span>
                <span className="pb-1 text-sm text-slate-500">
                  Package price — confirm before purchase
                </span>
              </div>

              <div className="mt-6 space-y-5">
                {packageItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div key={item.name} className="flex gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                        <Icon size={23} />
                      </div>

                      <div>
                        <h3 className="font-semibold text-slate-900">
                          {item.name}
                        </h3>
                        <p className="mt-1 text-sm text-slate-600">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-7 flex items-start gap-2 text-sm text-slate-600">
                <CheckCircle2
                  size={19}
                  className="mt-0.5 shrink-0 text-green-600"
                />
                <p>
                  Contact our team to confirm specifications, availability,
                  installation and any additional charges.
                </p>
              </div>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700 sm:w-auto"
              >
                <MessageCircle size={20} />
                Enquire on WhatsApp
              </a>
            </div>
          </div>

          {/* Visual package card */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=85"
              alt="Solar panels installed under sunlight"
              className="h-[420px] w-full rounded-2xl object-cover shadow-xl"
            />

            <div className="absolute -bottom-6 left-4 right-4 rounded-xl bg-white p-5 shadow-lg sm:left-8 sm:right-8">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-700">
                  <PackageCheck size={25} />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    Your First Step Towards Solar
                  </h3>
                  <p className="text-sm text-slate-600">
                    Ask us about the right setup for your needs.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
