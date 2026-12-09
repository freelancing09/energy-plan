

import { CalendarDays, Leaf, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function CompanyStory() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* Left: Company Story */}
          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-green-600">
              Our Story
            </span>

            <h2 className="mt-3 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
              A Journey Towards a
              <span className="text-green-600"> Sustainable Tomorrow</span>
            </h2>

            <div className="mt-6 space-y-5 text-slate-600 leading-7">
              <p>
                Energy Plan was established with a vision to make
                sustainable solutions more accessible and practical
                for individuals, businesses, and communities.
              </p>

              <p>
                Since 2017, our journey has focused on helping people
                explore cleaner energy, responsible water management,
                and healthier organic living.
              </p>

              <p>
                We believe sustainability is not just about technology.
                It is about creating smarter choices, reducing environmental
                impact, and building a better future for generations to come.
              </p>
            </div>

            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-green-600 transition hover:gap-3"
            >
              Become a Part of Our Journey
              <ArrowRight size={18} />
            </Link>
          </div>

          {/* Right: Journey Highlight */}
          <div className="relative">
            <div className="overflow-hidden rounded-3xl">
              <img
                src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=1000&auto=format&fit=crop&q=80"
                alt="Green sustainable environment"
                loading="lazy"
                className="h-[420px] w-full object-cover"
              />
            </div>

            {/* Experience Card */}
            <div className="absolute -bottom-6 left-4 right-4 rounded-2xl bg-white p-6 shadow-xl sm:-left-6 sm:right-auto sm:w-72">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-green-100 p-3 text-green-600">
                  <CalendarDays size={24} />
                </div>

                <div>
                  <p className="text-3xl font-extrabold text-slate-900">
                    Since 2017
                  </p>
                  <p className="text-sm text-slate-500">
                    Our Sustainability Journey
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 text-sm font-medium text-green-600">
                <Leaf size={16} />
                Building a greener future
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
