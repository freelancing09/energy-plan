

import { ArrowUpRight, Sun, Droplets, Sprout, Megaphone, } from "lucide-react";
import { Link } from "react-router-dom";

const projects = [
  {
    id: 1,
    title: "Solar Energy Solutions",
    category: "Solar Energy",
    description:
      "Solar solutions designed for residential and commercial energy requirements.",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=900&auto=format&fit=crop&q=80",
    icon: Sun,
    color: "text-orange-600",
    bg: "bg-orange-100",
  },
  {
    id: 2,
    title: "Water Treatment Solutions",
    category: "Water Management",
    description:
      "Water treatment and harvesting solutions that support responsible water use.",
    image:
      "https://images.unsplash.com/photo-1437482078695-73f5ca6c96e2?w=900&auto=format&fit=crop&q=80",
    icon: Droplets,
    color: "text-sky-600",
    bg: "bg-sky-100",
  },
  {
    id: 3,
    title: "Organic Gardening",
    category: "Organic Living",
    description:
      "Organic food and gardening initiatives that encourage healthier, greener living.",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900&auto=format&fit=crop&q=80",
    icon: Sprout,
    color: "text-green-600",
    bg: "bg-green-100",
  },
  {
    id: 4,
    title: "Advertising & Event Solutions",
    category: "Plan AD & Events",
    description:
      "Creative advertising, promotional videos, social media campaigns, outdoor hoardings and event branding.",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80",
    icon: Megaphone,
    color: "text-purple-600",
    bg: "bg-purple-100",
  },
];

function ProjectCard({ project }) {
  const Icon = project.icon;

  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
      <div className="relative h-60 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />

        <div
          className={`absolute left-4 top-4 flex items-center gap-2 rounded-full ${project.bg} px-3 py-2 text-sm font-semibold ${project.color}`}
        >
          <Icon size={16} />
          {project.category}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-900">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-6 text-slate-600">
          {project.description}
        </p>

        <Link
          to="/projects"
          className="mt-5 inline-flex items-center gap-2 font-semibold text-orange-600 transition hover:gap-3"
        >
          Explore Projects
          <ArrowUpRight size={18} />
        </Link>
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-green-600">
            Our Work
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Building a Sustainable Future Together
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Explore Energy Plan's solutions across solar energy, water
            treatment, organic living, and advertising & event services.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* View All Projects */}
        <div className="mt-12 text-center">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-7 py-3.5 font-semibold text-white transition hover:bg-green-300"
          >
            View All Projects
            <ArrowUpRight size={18} />
          </Link>
        </div>

      </div>
    </section>
  );
}
