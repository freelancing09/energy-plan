

import { Quote, Leaf } from "lucide-react";

export default function LeadershipSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* Leadership Image */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -left-4 -top-4 h-32 w-32 rounded-tl-3xl border-l-4 border-t-4 border-green-500" />

            <div className="relative overflow-hidden rounded-3xl">
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=900&auto=format&fit=crop&q=80"
                alt="Leadership portrait placeholder"
                loading="lazy"
                className="h-112.5 w-full object-cover"
              />

              <div className="absolute inset-0 bg-linear-to-t from-slate-900/50 to-transparent" />
            </div>

            {/* Name card */}
            <div className="absolute -bottom-5 left-4 right-4 rounded-2xl bg-white p-5 shadow-xl sm:left-8 sm:right-8">
              <h3 className="text-xl font-bold text-slate-900">
                Hasnain Arij
              </h3>

              <p className="mt-1 font-medium text-green-600">
                Managing Director
              </p>

              <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                <Leaf size={16} className="text-green-600" />
                Energy Plan
              </div>
            </div>
          </div>

          {/* Leadership Message */}
          <div className="pt-8 lg:pt-0">
            <span className="text-sm font-bold uppercase tracking-widest text-green-600">
              Leadership
            </span>

            <h2 className="mt-3 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
              A Message from Our
              <span className="text-green-600"> Managing Director</span>
            </h2>

            <div className="mt-8 inline-flex rounded-2xl bg-green-50 p-4 text-green-600">
              <Quote size={32} />
            </div>

            <div className="mt-5 space-y-5 text-slate-600 leading-8">
              <p>
                At Energy Plan, we believe that a sustainable future
                begins with the choices we make today. Our goal is to
                make sustainable solutions more accessible and practical
                for families, businesses, and communities.
              </p>

              <p>
                Through renewable energy, responsible water management,
                and organic living, we aim to encourage positive change
                and create lasting value for our customers.
              </p>

              <p>
                We are grateful to everyone who has been part of our
                journey and look forward to continuing our efforts
                toward a greener and better future.
              </p>
            </div>

            <div className="mt-8 border-l-4 border-green-500 pl-5">
              <p className="font-bold text-slate-900">
                Hasnain Arij
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Managing Director, Energy Plan
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
