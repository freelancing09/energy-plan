
import { Link } from "react-router-dom";

import {
  ArrowRight,
  Sun,
  Leaf,
  ShieldCheck,
  Droplets,
  Sprout,
  Megaphone,
} from "lucide-react";

import TrustMetrics from "../components/TrustMetrics";
import CoreServices from "../components/CoreServices";
import IndustriesSection from "../components/IndustriesSection";
import HowWeWork from "../components/HowWeWork";
import FeaturedSolarPackage from "../components/FeaturedSolarPackage";
import ProjectsSection from "../components/ProjectsSection";
import FinalCTA from "../components/FinalCTA";

const services = [
  {
    title: "Solar Energy",
    description: "Residential, commercial and industrial solar solutions.",
    icon: Sun,
    color: "bg-orange-100 text-orange-600",
    link: "/solar",
  },
  {
    title: "Water Treatment",
    description: "Water purification, filtration and rainwater harvesting.",
    icon: Droplets,
    color: "bg-sky-100 text-sky-600",
    link: "/water",
  },
  {
    title: "Organic Food & Gardening",
    description: "Organic food, kitchen gardening and sustainable growing.",
    icon: Sprout,
    color: "bg-green-100 text-green-600",
    link: "/organic",
  },
  {
    title: "Plan AD & Events",
    description: "Digital advertising, outdoor promotions and event branding.",
    icon: Megaphone,
    color: "bg-purple-100 text-purple-600",
    link: "/advertising-events",
  },
];

function Home() {
  return (
    <>
      
<section className="relative isolate overflow-hidden bg-emerald-950">
  {/* Background photograph */}
  <img
    src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=2200&q=85"
    alt=""
    aria-hidden="true"
    className="absolute inset-0 h-full w-full object-cover"
  />

  {/* Dark overlays */}
  <div className="absolute inset-0 bg-linear-to-r from-emerald-950/95 via-emerald-950/85 to-emerald-950/70" />
  <div className="absolute inset-0 bg-linear-to-t from-slate-950/50 via-transparent to-emerald-950/20" />

  {/* Decorative glow */}
  <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-green-400/20 blur-[120px]" />
  <div className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-orange-400/10 blur-[120px]" />

  <div className="relative mx-auto max-w-7xl px-6 py-10 lg:px-8 lg:py-12">
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">

      {/* LEFT CONTENT */}
      <div className="relative z-10">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-300/30 bg-green-300/10 px-4 py-2 backdrop-blur-md">
          <Leaf size={17} className="text-green-300" />
          <span className="text-sm font-semibold text-green-100">
            Sustainable Solutions Since 2017
          </span>
        </div>

        <h1 className="max-w-2xl text-4xl font-black leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
          One Partner.
          <span className="mt-2 block bg-linear-to-r from-green-300 via-emerald-300 to-orange-300 bg-clip-text text-transparent">
            Four Ways to Make an Impact.
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-base leading-8 text-slate-200 sm:text-lg">
          From clean solar energy and water treatment to organic
          living, advertising and events, Energy Plan brings multiple
          solutions together to support your home, business and brand.
        </p>

        {/* CTA */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Link
            to="/contact#enquiry-form"
            className="group inline-flex items-center justify-center gap-3 rounded-xl border border-pink-300/50 bg-[#41e151fa] px-7 py-4 font-bold text-white shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-2xl"
          >
            Discuss Your Requirement
            <ArrowRight
              size={19}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>

          
<Link
  to="/#services"
  className="inline-flex items-center justify-center gap-2 rounded-xl border border-pink-300/50 bg-[#217529fa] px-7 py-4 font-semibold text-white backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg"
>
  Explore Our Services
</Link>

        </div>

        {/* Trust indicators */}
        <div className="mt-9 flex flex-wrap gap-x-7 gap-y-4 border-t border-white/15 pt-6">
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-green-300" size={20} />
            <span className="text-sm font-medium text-slate-200">
              Trusted Solutions
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Sun className="text-orange-300" size={20} />
            <span className="text-sm font-medium text-slate-200">
              Clean Energy
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Leaf className="text-green-300" size={20} />
            <span className="text-sm font-medium text-slate-200">
              Sustainable Living
            </span>
          </div>
        </div>
      </div>

      {/* RIGHT SERVICE PANEL */}
      <div className="relative">
        <div className="relative overflow-hidden rounded-4xl border border-white/20 bg-emerald-950/55 p-5 shadow-2xl shadow-black/30 backdrop-blur-md sm:p-7">

          {/* Panel decoration */}
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-8 -top-8 h-44 w-44 rounded-full border border-white/10" />

          <div className="relative mb-6">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-green-300">
              What We Do
            </span>

            <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
              Our Four Core Services
            </h2>

            <p className="mt-2 text-sm leading-6 text-green-100/80">
              Different needs. Sustainable solutions. One partner.
            </p>
          </div>

          <div className="relative grid grid-cols-1 gap-3 sm:grid-cols-2">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <Link
                  key={service.title}
                  to={service.link}
                  className="group flex min-h-45 flex-col rounded-2xl border border-white/70 bg-white/96 p-4 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl sm:p-5"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${service.color} transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110`}
                    >
                      <Icon size={24} />
                    </div>

                    <span className="text-sm font-bold text-slate-300">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-extrabold text-slate-900 transition-colors group-hover:text-green-700 sm:text-lg">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {service.description}
                  </p>

                  <span className="mt-auto inline-flex items-center gap-2 pt-3 text-sm font-bold text-green-700">
                    Explore Service
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-2"
                    />
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="relative mt-4 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-center backdrop-blur-sm">
            <p className="text-sm font-semibold text-white">
              Four service categories. One trusted partner.
            </p>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>


      {/* Trust indicators */}
      <TrustMetrics />

      {/* Core services */}
      <div id="services" className="scroll-mt-24">
        <CoreServices />
      </div>

      <IndustriesSection />
      <HowWeWork />
      <FeaturedSolarPackage />
      <ProjectsSection />
      <FinalCTA />
    </>
  );
}

export default Home;
