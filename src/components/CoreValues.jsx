

import {
  Leaf,
  Handshake,
  Lightbulb,
  HeartHandshake,
  Earth,
  ShieldCheck,
} from "lucide-react";

const values = [
  {
    title: "Sustainability",
    description:
      "We promote solutions that support environmental protection and responsible use of natural resources.",
    icon: Leaf,
    color: "bg-green-100 text-green-700",
  },
  {
    title: "Trust & Integrity",
    description:
      "We believe in honest communication, transparency, and building lasting relationships with our customers.",
    icon: Handshake,
    color: "bg-blue-100 text-blue-700",
  },
  {
    title: "Innovation",
    description:
      "We continuously explore practical and improved approaches to sustainable energy and living.",
    icon: Lightbulb,
    color: "bg-orange-100 text-orange-700",
  },
  {
    title: "Customer Commitment",
    description:
      "We understand our customers' needs and aim to provide solutions suited to their requirements.",
    icon: HeartHandshake,
    color: "bg-purple-100 text-purple-700",
  },
  {
    title: "Environmental Responsibility",
    description:
      "We encourage choices that help reduce environmental impact and protect our planet.",
    icon: Earth,
    color: "bg-teal-100 text-teal-700",
  },
  {
    title: "Quality & Reliability",
    description:
      "We strive to deliver dependable products, thoughtful solutions, and quality service.",
    icon: ShieldCheck,
    color: "bg-rose-100 text-rose-700",
  },
];

function ValueCard({ value }) {
  const Icon = value.icon;

  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-lg sm:p-8">
      <div
        className={`inline-flex rounded-xl p-3 ${value.color} transition duration-300 group-hover:scale-110`}
      >
        <Icon size={28} />
      </div>

      <h3 className="mt-5 text-xl font-bold text-slate-900">
        {value.title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-slate-600">
        {value.description}
      </p>
    </div>
  );
}

export default function CoreValues() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-green-600">
            What We Believe In
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Our Core Values
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            The principles that guide our decisions, shape our work,
            and define our commitment to a sustainable future.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value) => (
            <ValueCard key={value.title} value={value} />
          ))}
        </div>

      </div>
    </section>
  );
}
