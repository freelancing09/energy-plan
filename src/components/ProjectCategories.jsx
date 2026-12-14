
import {Link} from "react-router-dom";
import {
  Sun,
  Droplets,
  Sprout,
  Megaphone,
  ArrowUpRight,
} from "lucide-react";

const categories = [
  {
    icon: Sun,
    title: "Solar Energy Projects",
    description:
      "Explore solar energy applications for residential, commercial, and industrial requirements.",
    count: "Solar Solutions",
    color: "bg-orange-100 text-orange-600",
    link: "/solar",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80",
  },
  {
    icon: Droplets,
    title: "Water Treatment Projects",
    description:
      "Discover water purification, filtration, and rainwater management applications.",
    count: "Water Solutions",
    color: "bg-blue-100 text-blue-600",
    link: "/water",
    image:
      "https://images.unsplash.com/photo-1530053969600-caed2596d242?auto=format&fit=crop&w=900&q=80",
  },
  {
    icon: Sprout,
    title: "Organic & Gardening Projects",
    description:
      "See examples of sustainable growing, organic farming, and gardening concepts.",
    count: "Green Living",
    color: "bg-green-100 text-green-600",
    link: "/organic",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80",
  },
  {
    icon: Megaphone,
    title: "Plan AD & Events",
    description:
      "Explore digital advertising, promotional videos, social media creatives, outdoor hoardings, digital boards, and event branding.",
    count: "Advertising & Events",
    color: "bg-purple-100 text-purple-600",
    link: "/advertising-events",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80",
  },

];

export default function ProjectCategories() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="font-semibold uppercase tracking-wider text-green-700">
            Explore Our Work
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Projects Across Our Core Solutions
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Explore the different areas where sustainable solutions
            can make a meaningful difference.
          </p>
        </div>

        {/* Category cards */}
        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <div
                key={category.title}
                className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />

                  <span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-slate-700">
                    {category.count}
                  </span>
                </div>

                <div className="p-7">
                  <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${category.color}`}>
                    <Icon size={25} />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900">
                    {category.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {category.description}
                  </p>
               
                  <Link
                    to={category.link}
                    className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-zinc-300 px-5 py-3 font-semibold text-slate-700 transition-all duration-300 hover:border-green-700 hover:bg-green-200 hover:text-white hover:shadow-lg"
                  >
                    Explore Category
                    <ArrowUpRight
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </Link>

                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
