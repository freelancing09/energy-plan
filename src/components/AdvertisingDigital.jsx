

import {
  Video,
  Smartphone,
  Image,
  Share2,
  ArrowUpRight,
} from "lucide-react";

const digitalServices = [
  {
    icon: Video,
    title: "Advertising Videos",
    description:
      "Promotional video content designed to introduce your business, products and services.",
    color: "bg-orange-100 text-orange-600",
  },
  {
    icon: Smartphone,
    title: "Reels & Short Videos",
    description:
      "Short-form promotional videos for social media platforms to help communicate your message.",
    color: "bg-purple-100 text-purple-600",
  },
  {
    icon: Image,
    title: "Social Media Creatives",
    description:
      "Creative promotional posts, banners and visual content for your social media presence.",
    color: "bg-sky-100 text-sky-600",
  },
  {
    icon: Share2,
    title: "Digital Promotions",
    description:
      "Digital campaign materials to help businesses promote offers, announcements and events.",
    color: "bg-green-100 text-green-600",
  },
];

function AdvertisingDigital() {
  return (
    <section
      id="advertising-services"
      className="bg-slate-50 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-700">
            Indoor & Digital Advertising
          </span>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Make Your Business Stand Out Online
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            Present your business with engaging videos, creative social
            media content and digital promotional materials that communicate
            your brand message.
          </p>
        </div>

        {/* Service cards */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {digitalServices.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-orange-200 hover:shadow-xl"
              >
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl ${service.color} transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon size={28} />
                </div>

                <h3 className="mt-6 text-xl font-bold text-slate-900">
                  {service.title}
                </h3>

                <p className="mt-3 flex-grow text-sm leading-7 text-slate-600">
                  {service.description}
                </p>

                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-orange-600">
                  Creative Promotion
                  <ArrowUpRight size={16} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 rounded-3xl bg-slate-900 px-7 py-10 text-center text-white sm:px-12">
          <h3 className="text-2xl font-bold sm:text-3xl">
            Have a Business to Promote?
          </h3>

          <p className="mx-auto mt-3 max-w-2xl leading-7 text-slate-300">
            Tell us about your advertising requirements and let's discuss
            a suitable promotional approach.
          </p>

          <a
            href="/contact#enquiry-form"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 font-semibold text-white transition hover:bg-orange-600"
          >
            Discuss Your Requirement
            <ArrowUpRight size={18} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default AdvertisingDigital;
