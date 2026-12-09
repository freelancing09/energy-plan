
import {
  House,
  Hospital,
  Factory,
  Hotel,
  ArrowUpRight,
} from "lucide-react";

const industries = [
  {
    title: "Households",
    subtitle: "Sustainable Living at Home",
    description:
      "Reduce electricity bills, improve water quality and grow healthier food with affordable eco-friendly solutions for your home.",

    icon: House,

    color: "green",

    benefits: [
      "Residential solar systems",
      "Water conservation",
      "Organic rooftop gardens",
    ],
  },

  {
    title: "Hospitals",
    subtitle: "Reliable Energy for Healthcare",
    description:
      "Support healthcare facilities with dependable solar energy solutions and practical water conservation systems.",

    icon: Hospital,

    color: "blue",

    benefits: [
      "Solar power solutions",
      "Water management",
      "Energy cost optimization",
    ],
  },

  {
    title: "Industries",
    subtitle: "Smarter Business Operations",
    description:
      "Help industrial and commercial facilities reduce operating expenses through sustainable energy and resource management.",

    icon: Factory,

    color: "orange",

    benefits: [
      "Commercial solar systems",
      "Reduced electricity costs",
      "Customized solutions",
    ],
  },

  {
    title: "Hotels",
    subtitle: "Eco-Friendly Hospitality",
    description:
      "Create more sustainable hospitality spaces with solar energy, efficient water management and green environments.",

    icon: Hotel,

    color: "purple",

    benefits: [
      "Solar energy systems",
      "Water recycling",
      "Green spaces",
    ],
  },
];

function IndustriesSection() {
  const colorStyles = {
    green: {
      icon: "bg-green-100 text-green-700",
      accent: "bg-green-500",
    },

    blue: {
      icon: "bg-blue-100 text-blue-700",
      accent: "bg-blue-500",
    },

    orange: {
      icon: "bg-orange-100 text-orange-700",
      accent: "bg-orange-500",
    },

    purple: {
      icon: "bg-purple-100 text-purple-700",
      accent: "bg-purple-500",
    },
  };

  return (
    <section className="bg-white py-20">

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}
        <div className="max-w-2xl">

          <span className="inline-flex rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-700">
            Who We Serve
          </span>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">

            Sustainable Solutions
            <span className="text-green-700">
              {" "}for Every Sector
            </span>

          </h2>

          <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">

            Our solutions are designed to serve different needs,
            from individual homes to large commercial facilities.
            We help every sector take a practical step toward sustainability.

          </p>

        </div>

        {/* Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {industries.map((industry) => {

            const Icon = industry.icon;
            const styles = colorStyles[industry.color];

            return (
              <article
                key={industry.title}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >

                {/* Accent */}
                <div
                  className={`absolute left-0 top-0 h-1 w-full ${styles.accent}`}
                />

                {/* Icon */}
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl ${styles.icon}`}
                >
                  <Icon size={28} />
                </div>

                {/* Title */}
                <h3 className="mt-6 text-xl font-bold text-slate-900">
                  {industry.title}
                </h3>

                {/* Subtitle */}
                <p className="mt-2 text-sm font-medium text-green-700">
                  {industry.subtitle}
                </p>

                {/* Description */}
                <p className="mt-4 text-sm leading-6 text-slate-600">
                  {industry.description}
                </p>

                {/* Benefits */}
                <ul className="mt-5 space-y-3">

                  {industry.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2 text-sm text-slate-600"
                    >

                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-green-500" />

                      <span>{benefit}</span>

                    </li>
                  ))}

                </ul>

                {/* Decorative link */}
                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">

                  <span className="text-sm font-semibold text-slate-700">
                    Sustainable Solutions
                  </span>

                  <ArrowUpRight
                    size={18}
                    className="text-green-700 transition group-hover:translate-x-1 group-hover:-translate-y-1"
                  />

                </div>

              </article>
            );
          })}

        </div>

      </div>

    </section>
  );
}

export default IndustriesSection;