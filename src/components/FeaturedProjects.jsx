

import { useState } from "react";
import { MapPin, ArrowUpRight } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Residential Solar Installation",
    category: "Solar",
    location: "Project location to be confirmed",
    description:
      "Illustrative example of a rooftop solar installation for residential energy needs.",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 2,
    title: "Commercial Solar Solution",
    category: "Solar",
    location: "Project location to be confirmed",
    description:
      "Illustrative example of solar energy for a commercial property.",
    image:
      "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 3,
    title: "Water Purification System",
    category: "Water",
    location: "Project location to be confirmed",
    description:
      "Illustrative example of a water purification and filtration solution.",
    image:
      "https://images.unsplash.com/photo-1530053969600-caed2596d242?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 4,
    title: "Water Management Solution",
    category: "Water",
    location: "Project location to be confirmed",
    description:
      "Illustrative example of responsible water management.",
    image:
      "https://images.unsplash.com/photo-1437482078695-73f5ca6c96e2?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 5,
    title: "Organic Vegetable Garden",
    category: "Organic",
    location: "Project location to be confirmed",
    description:
      "Illustrative example of a sustainable vegetable garden.",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 6,
    title: "Sustainable Growing Space",
    category: "Organic",
    location: "Project location to be confirmed",
    description:
      "Illustrative example of organic growing and gardening practices.",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1000&q=80",
  },
];

const filters = ["All", "Solar", "Water", "Organic"];

export default function FeaturedProjects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter
        );

  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="font-semibold uppercase tracking-wider text-green-700">
            Project Gallery
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Explore Our Project Categories
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Browse examples across solar energy, water treatment,
            and organic solutions.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
              className={`rounded-full px-6 py-2.5 text-sm font-semibold transition ${
                activeFilter === filter
                  ? "bg-green-600 text-white shadow-md"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-green-500 hover:text-green-700"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Project cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-60 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />

                <span className="absolute left-4 top-4 rounded-full bg-green-600 px-4 py-1.5 text-xs font-semibold text-white">
                  {project.category}
                </span>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <MapPin size={16} className="text-green-600" />
                  {project.location}
                </div>

                <h3 className="mt-3 text-xl font-bold text-slate-900">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {project.description}
                </p>

                <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-green-700">
                  Project example
                  <ArrowUpRight size={17} />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Empty state */}
        {filteredProjects.length === 0 && (
          <p className="py-10 text-center text-slate-500">
            No projects found in this category.
          </p>
        )}
      </div>
    </section>
  );
}
