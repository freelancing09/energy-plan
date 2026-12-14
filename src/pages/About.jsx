
import { Link } from "react-router-dom";
import { ArrowRight, Leaf } from "lucide-react";
import CompanyStory from "../components/CompanyStory";
import MissionVision from "../components/MissionVision";
import CoreValues from "../components/CoreValues";
import LeadershipSection from "../components/LeadershipSection";
import WhyChooseUs from "../components/WhyChooseUs";
import AboutCTA from "../components/AboutCTA";

export default function About() {
  return (
    <>
      {/* About Hero */}
      <section className="relative overflow-hidden bg-slate-900 py-24 sm:py-32">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-200"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D')",
          }}
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-linear-to-r from-slate-950 via-slate-900/90 to-slate-900/60" />

        {/* Content */}
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-400/30 bg-green-400/10 px-4 py-2 text-sm font-semibold text-green-400">
              <Leaf size={16} />
              About Energy Plan
            </div>

            <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              Creating a Greener Future,
              <span className="text-green-400"> Together.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              We believe sustainable living should be accessible,
              practical, and beneficial for everyone. Energy Plan
              brings together renewable energy, water solutions,
              and organic living to help create a better tomorrow.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#b0dfb0fa] px-7 py-4 font-semibold text-white transition hover:bg-pink-500"
              >
                Connect With Us
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/"
                className="inline-flex items-center justify-center rounded-xl border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-slate-900"
              >
                Explore Our Solutions
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CompanyStory />
      <MissionVision />
      <CoreValues />
      <LeadershipSection />
      <WhyChooseUs />
      <AboutCTA />

    </>
  );
}
