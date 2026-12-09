

import {
  CalendarDays,
  Presentation,
  Flag,
  Gift,
  Users,
  ArrowUpRight,
} from "lucide-react";

const eventServices = [
  {
    icon: CalendarDays,
    title: "Event Advertising",
    description:
      "Promotional creatives and advertising materials to build awareness before and during events.",
    color: "bg-orange-100 text-orange-600",
  },
  {
    icon: Presentation,
    title: "Event Branding",
    description:
      "Branded backdrops, banners and visual displays that give events a consistent identity.",
    color: "bg-purple-100 text-purple-600",
  },
  {
    icon: Flag,
    title: "Promotional Displays",
    description:
      "Event signage, promotional stands and display materials to communicate your brand message.",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: Gift,
    title: "Brand Promotion",
    description:
      "Creative promotional activities and branded materials to introduce products and services.",
    color: "bg-green-100 text-green-600",
  },
];

function AdvertisingEventsPromotion() {
  return (
    <section className="bg-slate-50 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-purple-700">
            <CalendarDays size={16} />
            Events & Brand Promotion
          </span>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Create Experiences That People Remember
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            Give your events and brand promotions a professional identity
            through creative advertising, branded displays and promotional
            materials.
          </p>
        </div>

        {/* Main visual */}
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-2">

          <div className="relative overflow-hidden rounded-3xl shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85"
              alt="Event venue with lighting and audience"
              className="h-72 w-full object-cover sm:h-96"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

            <div className="absolute bottom-0 left-0 p-7 text-white sm:p-9">
              <p className="text-sm font-semibold uppercase tracking-widest text-purple-300">
                Events & Experiences
              </p>

              <h3 className="mt-2 text-2xl font-bold sm:text-3xl">
                Bring Your Brand to Life
              </h3>
            </div>
          </div>

          {/* Supporting content */}
          <div>
            <h3 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Make Every Brand Interaction Count
            </h3>

            <p className="mt-5 leading-8 text-slate-600">
              Whether you are introducing a new product, promoting a
              business event or creating a branded space, the right
              promotional materials help communicate your identity.
            </p>

            <div className="mt-7 space-y-5">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                  <Users size={22} />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">
                    Audience Engagement
                  </h4>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Create clear and engaging promotional experiences
                    for your audience.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                  <Presentation size={22} />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">
                    Consistent Brand Identity
                  </h4>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Maintain a consistent visual identity across event
                    materials and promotional displays.
                  </p>
                </div>
              </div>
            </div>

            <a
              href="/contact#enquiry-form"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-purple-700 px-6 py-3.5 font-semibold text-white transition hover:bg-purple-800"
            >
              Discuss Your Event
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>

        {/* Event service cards */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {eventServices.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-purple-200 hover:shadow-xl"
              >
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl ${service.color} transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon size={27} />
                </div>

                <h3 className="mt-6 text-lg font-bold text-slate-900">
                  {service.title}
                </h3>

                <p className="mt-3 flex-grow text-sm leading-7 text-slate-600">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default AdvertisingEventsPromotion;
