

import { CheckCircle2, MessageCircle, Sun } from "lucide-react";

const packageFeatures = [
  "1 Solar Panel",
  "1 Battery",
  "3 DC Mercury Bulbs",
];

export default function FeaturedSolarPackage() {
  const whatsappNumber = "919162313786";

  const message = encodeURIComponent(
    "Hello Energy Plan, I am interested in your ₹5,000 Starter Solar Kit. Please share more details."
  );

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 overflow-hidden rounded-3xl bg-white shadow-lg lg:grid-cols-2">

          {/* Left: Package Image */}
          <div className="relative flex min-h-[350px] items-center justify-center bg-orange-50 p-8">
            <img
              src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1000&auto=format&fit=crop&q=80"
              alt="Solar panels installed under sunlight"
              className="h-72 w-full rounded-2xl object-cover sm:h-96"
            />

            <div className="absolute left-8 top-8 rounded-full bg-orange-500 px-4 py-2 text-sm font-bold text-white shadow-md">
              Starter Package
            </div>
          </div>

          {/* Right: Package Details */}
          <div className="p-8 sm:p-12">
            <div className="mb-4 flex items-center gap-2 text-orange-600">
              <Sun size={22} />
              <span className="text-sm font-bold uppercase tracking-wider">
                Affordable Solar Solution
              </span>
            </div>

            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              Starter Solar Kit
            </h2>

            <p className="mt-4 text-slate-600">
              Start your journey towards clean and affordable energy with
              Energy Plan's starter solar package.
            </p>

            <div className="mt-6">
              <p className="text-sm font-medium text-slate-500">
                Package Price
              </p>
              <p className="mt-1 text-4xl font-extrabold text-orange-600">
                ₹5,000
              </p>
            </div>

            <div className="mt-8">
              <h3 className="font-semibold text-slate-900">
                What's Included?
              </h3>

              <ul className="mt-4 space-y-3">
                {packageFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-slate-700"
                  >
                    <CheckCircle2
                      size={20}
                      className="shrink-0 text-green-600"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-4 font-semibold text-white transition hover:bg-green-700 sm:w-auto"
            >
              <MessageCircle size={20} />
              Enquire on WhatsApp
            </a>

            <p className="mt-4 text-xs text-slate-500">
              *Price and package availability should be confirmed with Energy
              Plan before publication.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
