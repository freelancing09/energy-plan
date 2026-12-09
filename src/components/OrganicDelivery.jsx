

import {
  CheckCircle2,
  PackageCheck,
  Truck,
  Leaf,
  MessageCircle,
} from "lucide-react";

export default function OrganicDelivery() {
  const message =
    "Hello Energy Plan, I would like to know more about your organic food products and delivery options.";

  const whatsappLink = `https://wa.me/919162313786?text=${encodeURIComponent(
    message
  )}`;

  const features = [
    {
      icon: Leaf,
      title: "Product Selection",
      description:
        "Explore available organic food products and seasonal produce.",
    },
    {
      icon: CheckCircle2,
      title: "Quality Awareness",
      description:
        "Get information about product sourcing, handling, and quality standards.",
    },
    {
      icon: PackageCheck,
      title: "Careful Packaging",
      description:
        "Learn about suitable packaging and handling practices for fresh products.",
    },
    {
      icon: Truck,
      title: "Delivery Enquiries",
      description:
        "Contact our team to check product availability and delivery locations.",
    },
  ];

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=85"
              alt="Fresh vegetables and organic food produce"
              className="h-[350px] w-full rounded-2xl object-cover shadow-lg sm:h-[480px]"
              loading="lazy"
            />

            <div className="absolute -bottom-6 right-4 rounded-xl bg-green-600 p-5 text-white shadow-lg sm:right-8">
              <p className="text-2xl font-bold">Fresh</p>
              <p className="mt-1 text-sm text-green-100">
                Food-focused choices
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="pt-5 lg:pt-0">
            <span className="font-semibold uppercase tracking-wider text-green-700">
              From Selection to Delivery
            </span>

            <h2 className="mt-3 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
              Discover Organic Food with Confidence
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Choosing organic food involves more than selecting a
              product. Understanding its source, availability, handling,
              and delivery options can help you make informed decisions.
            </p>

            {/* Feature list */}
            <div className="mt-8 space-y-6">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className="flex items-start gap-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-green-100 text-green-700">
                      <Icon size={22} />
                    </div>

                    <div>
                      <h3 className="font-bold text-slate-900">
                        {feature.title}
                      </h3>

                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* WhatsApp CTA */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex items-center gap-2 rounded-lg bg-green-600 px-7 py-3.5 font-semibold text-white transition hover:bg-green-700"
            >
              <MessageCircle size={20} />
              Ask About Availability
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
