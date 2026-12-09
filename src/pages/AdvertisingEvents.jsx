
import { Link } from "react-router-dom";

import {
  ArrowRight,
  Megaphone,
  MonitorPlay,
  PanelsTopLeft,
  CalendarDays,
  // Billboard,
  Sparkles,
} from "lucide-react";
import AdvertisingDigital from "../components/AdvertisingDigital";
import AdvertisingOutdoor from "../components/AdvertisingOutdoor";
import AdvertisingEventsPromotion from "../components/AdvertisingEventsPromotion";
import AdvertisingProcess from "../components/AdvertisingProcess";

function AdvertisingEvents() {
  return (
    <>
      <section className="relative overflow-hidden bg-slate-950 text-white">
        {/* Background decoration */}
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-orange-500/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
          {/* LEFT CONTENT */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-400/10 px-4 py-2">
              <Megaphone size={16} className="text-orange-400" />
              <span className="text-sm font-medium text-orange-300">
                Plan AD & Events
              </span>
            </div>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Make Your Brand
              <span className="block text-orange-400">
                Impossible to Ignore.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              Promote your business, reach your audience and create
              memorable experiences with digital advertising, outdoor
              promotions and event branding solutions from Plan AD & Events.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/contact#enquiry-form"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-4 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-orange-600"
              >
                Discuss Your Campaign
                <ArrowRight size={18} />
              </Link>

              <a
                href="#advertising-services"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-600 px-6 py-4 font-semibold text-white transition hover:border-orange-400 hover:text-orange-400"
              >
                Explore Our Services
              </a>
            </div>

            {/* Service highlights */}
            <div className="mt-10 flex flex-wrap gap-3">
              {["Digital Advertising", "Outdoor Promotion", "Event Branding"].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-full border border-slate-700 bg-slate-900/70 px-4 py-2 text-sm text-slate-300"
                  >
                    {item}
                  </span>
                )
              )}
            </div>
          </div>
          
          {/* RIGHT VISUAL */}
          <div className="grid grid-cols-2 items-stretch gap-4">

            {/* Card 1: Digital Ads */}
            <div className="group flex min-h-56 flex-col justify-between rounded-3xl border border-white/10 bg-linear-to-br from-orange-500 to-orange-700 p-6 shadow-xl transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:shadow-2xl hover:shadow-orange-500/20">
              <MonitorPlay
                size={38}
                className="transition-transform duration-300 group-hover:scale-110"
              />
              <div>
                <p className="text-xl font-bold">Digital Ads</p>
                <p className="mt-2 text-sm leading-6 text-orange-100">
                  Videos, reels and social media creatives
                </p>
              </div>
            </div>

            {/* Card 2: Outdoor Ads */}
            <div className="group flex min-h-56 flex-col justify-between rounded-3xl border border-white/10 bg-linear-to-br from-purple-600 to-indigo-800 p-6 shadow-xl transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:shadow-2xl hover:shadow-purple-500/20">
              <PanelsTopLeft
                size={38}
                className="transition-transform duration-300 group-hover:scale-110"
              />
              <div>
                <p className="text-xl font-bold">Outdoor Ads</p>
                <p className="mt-2 text-sm leading-6 text-purple-100">
                  Hoardings and digital boards
                </p>
              </div>
            </div>

            {/* Card 3: Event Promotion */}
            <div className="group flex min-h-56 flex-col justify-between rounded-3xl border border-white/10 bg-linear-to-br from-sky-600 to-blue-800 p-6 shadow-xl transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:shadow-2xl hover:shadow-sky-500/20">
              <CalendarDays
                size={38}
                className="transition-transform duration-300 group-hover:scale-110"
              />
              <div>
                <p className="text-xl font-bold">Event Promotion</p>
                <p className="mt-2 text-sm leading-6 text-sky-100">
                  Event advertising and branding
                </p>
              </div>
            </div>

            {/* Card 4: Brand Visibility */}
            <div className="group flex min-h-56 flex-col justify-between rounded-3xl border border-white/10 bg-linear-to-br from-green-600 to-emerald-800 p-6 shadow-xl transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:shadow-2xl hover:shadow-green-500/20">
              <Sparkles
                size={38}
                className="transition-transform duration-300 group-hover:scale-110"
              />
              <div>
                <p className="text-xl font-bold">Brand Visibility</p>
                <p className="mt-2 text-sm leading-6 text-green-100">
                  Creative ways to reach your audience
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
      <AdvertisingDigital />
      <AdvertisingOutdoor />
      <AdvertisingEventsPromotion />
      <AdvertisingProcess />
      
    </>
  );
}

export default AdvertisingEvents;
