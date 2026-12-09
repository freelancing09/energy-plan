

import {
  PanelsTopLeft,
  Monitor,
  MapPin,
  Megaphone,
  ArrowUpRight,
} from "lucide-react";

const outdoorServices = [
  {
    icon: PanelsTopLeft,
    number: "01",
    title: "Hoarding & Billboard Installation",
    description:
      "Outdoor advertising displays designed to present your brand, products and promotional messages in visible locations.",
    color: "bg-orange-100 text-orange-600",
  },
  {
    icon: Monitor,
    number: "02",
    title: "Digital Advertising Boards",
    description:
      "Digital display solutions for promotional messages, advertisements and business announcements.",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: MapPin,
    number: "03",
    title: "Outdoor Promotional Displays",
    description:
      "Promotional banners, display materials and branding arrangements for outdoor spaces.",
    color: "bg-green-100 text-green-600",
  },
  {
    icon: Megaphone,
    number: "04",
    title: "Brand Visibility Campaigns",
    description:
      "Outdoor promotional activities that help businesses communicate their brand message to a wider audience.",
    color: "bg-purple-100 text-purple-600",
  },
];

function AdvertisingOutdoor() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}
        <div className="grid items-end gap-6 lg:grid-cols-2">
          <div>
            <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
              Outdoor Advertising
            </span>

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Take Your Brand Beyond the Screen
            </h2>
          </div>

          <p className="max-w-xl text-lg leading-8 text-slate-600 lg:justify-self-end">
            Make your business visible in the physical world through
            outdoor advertising displays, digital boards and promotional
            branding solutions.
          </p>
        </div>

        {/* Outdoor advertising image */}
        <div className="relative mt-12 overflow-hidden rounded-3xl">
          <img
            src="https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1600&q=85"
            alt="Illuminated outdoor advertising displays in a city"
            className="h-64 w-full object-cover sm:h-80 lg:h-96"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/30 to-transparent" />

          <div className="absolute inset-0 flex items-center p-8 sm:p-12">
            <div className="max-w-lg text-white">
              <p className="text-sm font-bold uppercase tracking-widest text-blue-300">
                Outdoor Brand Promotion
              </p>

              <h3 className="mt-3 text-2xl font-bold sm:text-4xl">
                Make Your Message Visible
              </h3>

              <p className="mt-4 leading-7 text-slate-200">
                From traditional hoardings to digital display boards,
                bring your promotional ideas into public spaces.
              </p>
            </div>
          </div>
        </div>

        {/* Service cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {outdoorServices.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.number}
                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${service.color} transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon size={27} />
                  </div>

                  <span className="text-sm font-bold text-slate-300">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-bold leading-7 text-slate-900">
                  {service.title}
                </h3>

                <p className="mt-3 flex-grow text-sm leading-7 text-slate-600">
                  {service.description}
                </p>

                <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-blue-700">
                  Outdoor Promotion
                  <ArrowUpRight size={16} />
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl bg-blue-50 p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h3 className="text-2xl font-bold text-slate-900">
              Planning an Outdoor Campaign?
            </h3>

            <p className="mt-2 max-w-xl leading-7 text-slate-600">
              Share your location, advertising requirements and campaign
              objectives with our team.
            </p>
          </div>

          <a
            href="/contact#enquiry-form"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-blue-700 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-800"
          >
            Enquire Now
            <ArrowUpRight size={18} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default AdvertisingOutdoor;
