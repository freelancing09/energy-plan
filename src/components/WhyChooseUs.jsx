

import {
  Award,
  Settings,
  Layers3,
  Headset,
} from "lucide-react";

const advantages = [
  {
    title: "Years of Experience",
    description:
      "Since 2017, we have been working toward making sustainable solutions accessible to homes, businesses, and communities.",
    icon: Award,
    color: "bg-orange-100 text-orange-600",
  },
  {
    title: "Customized Solutions",
    description:
      "We understand that every customer has different requirements and aim to recommend solutions that suit their needs.",
    icon: Settings,
    color: "bg-green-100 text-green-600",
  },
  {
    title: "Multiple Eco Solutions",
    description:
      "From solar energy to water management and organic living, explore sustainability solutions in one place.",
    icon: Layers3,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Customer Support",
    description:
      "We aim to guide customers through their journey, from understanding available solutions to making informed decisions.",
    icon: Headset,
    color: "bg-purple-100 text-purple-600",
  },
];

function AdvantageCard({ advantage }) {
  const Icon = advantage.icon;

  return (
    <div className="group rounded-2xl bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8">
      <div
        className={`inline-flex rounded-xl p-4 ${advantage.color} transition duration-300 group-hover:scale-110`}
      >
        <Icon size={28} />
      </div>

      <h3 className="mt-5 text-xl font-bold text-slate-900">
        {advantage.title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-slate-600">
        {advantage.description}
      </p>
    </div>
  );
}

export default function WhyChooseUs() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-orange-600">
            The Energy Plan Advantage
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Why Choose Energy Plan?
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            We combine sustainability-focused solutions, customer
            understanding, and a commitment to a greener future.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((advantage) => (
            <AdvantageCard
              key={advantage.title}
              advantage={advantage}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
