

import { Target, Eye, Leaf, Globe2 } from "lucide-react";

const content = [
  {
    title: "Our Mission",
    subtitle: "What we strive to do every day",
    description:
      "Our mission is to provide practical and sustainable solutions in renewable energy, water management, and organic living. We aim to help individuals, businesses, and communities adopt environmentally responsible practices through accessible solutions and reliable service.",
    points: [
      "Promote clean and renewable energy",
      "Encourage responsible water management",
      "Support healthier and organic living",
      "Deliver customer-focused sustainable solutions",
    ],
    icon: Target,
    secondaryIcon: Leaf,
    theme: "green",
  },
  {
    title: "Our Vision",
    subtitle: "The future we want to create",
    description:
      "Our vision is to contribute to a greener and more sustainable future where clean energy, responsible resource management, and environmentally conscious living become accessible choices for everyone.",
    points: [
      "A cleaner and greener environment",
      "Greater adoption of renewable energy",
      "Sustainable communities and businesses",
      "A better future for generations to come",
    ],
    icon: Eye,
    secondaryIcon: Globe2,
    theme: "blue",
  },
];

function MissionVisionCard({ item }) {
  const Icon = item.icon;
  const SecondaryIcon = item.secondaryIcon;

  const themeStyles =
    item.theme === "green"
      ? {
          background: "bg-green-50",
          icon: "bg-green-100 text-green-700",
          accent: "text-green-600",
          bullet: "bg-green-500",
          border: "border-green-100",
        }
      : {
          background: "bg-sky-50",
          icon: "bg-sky-100 text-sky-700",
          accent: "text-sky-600",
          bullet: "bg-sky-500",
          border: "border-sky-100",
        };

  return (
    <div
      className={`relative overflow-hidden rounded-3xl border ${themeStyles.border} ${themeStyles.background} p-8 sm:p-10`}
    >
      {/* Decorative icon */}
      <div className="absolute -right-8 -top-8 opacity-5">
        <SecondaryIcon size={180} />
      </div>

      {/* Main icon */}
      <div className={`inline-flex rounded-2xl p-4 ${themeStyles.icon}`}>
        <Icon size={32} />
      </div>

      <h3 className="mt-6 text-2xl font-bold text-slate-900 sm:text-3xl">
        {item.title}
      </h3>

      <p className={`mt-2 font-semibold ${themeStyles.accent}`}>
        {item.subtitle}
      </p>

      <p className="mt-5 leading-7 text-slate-600">
        {item.description}
      </p>

      <ul className="mt-6 space-y-3">
        {item.points.map((point) => (
          <li key={point} className="flex items-start gap-3">
            <span
              className={`mt-2 h-2 w-2 shrink-0 rounded-full ${themeStyles.bullet}`}
            />
            <span className="text-slate-700">{point}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function MissionVision() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-green-600">
            Our Purpose
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Mission & Vision
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Our purpose guides everything we do, while our vision
            inspires the sustainable future we strive to build.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 lg:grid-cols-2">
          {content.map((item) => (
            <MissionVisionCard key={item.title} item={item} />
          ))}
        </div>

      </div>
    </section>
  );
}
