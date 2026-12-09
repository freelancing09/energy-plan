
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

function ServiceCard({
  title,
  description,
  image,
  link,
  theme = "green",
  features = [],
}) {
  const themes = {
    green: {
      badge: "bg-green-100 text-green-700",
      button: "text-green-700 hover:text-green-900",
      border: "hover:border-green-200",
    },

    blue: {
      badge: "bg-blue-100 text-blue-700",
      button: "text-blue-700 hover:text-blue-900",
      border: "hover:border-blue-200",
    },

    orange: {
      badge: "bg-orange-100 text-orange-700",
      button: "text-orange-700 hover:text-orange-900",
      border: "hover:border-orange-200",
    },
  };

  const styles = themes[theme];

  return (
    <article
      className={`group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl ${styles.border}`}
    >

      {/* Image */}
      <div className="relative overflow-hidden">

        <img
          src={image}
          alt={title}
          loading="lazy"
          className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
        />

        {/* Category badge */}
        <div className="absolute left-4 top-4">

          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${styles.badge}`}
          >
            Eco-Friendly Solutions
          </span>

        </div>

      </div>

      {/* Content */}
      <div className="p-6">

        <h3 className="text-xl font-bold text-slate-900">
          {title}
        </h3>

        <p className="mt-3 text-sm leading-6 text-slate-600">
          {description}
        </p>

        {/* Features */}
        <ul className="mt-5 space-y-2">

          {features.map((feature, index) => (
            <li
              key={index}
              className="flex items-center gap-2 text-sm text-slate-600"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-green-500" />

              {feature}
            </li>
          ))}

        </ul>

        {/* Link */}
        <Link
          to={link}
          className={`mt-6 inline-flex items-center gap-2 font-semibold transition ${styles.button}`}
        >

          Learn More

          <ArrowRight
            size={18}
            className="transition group-hover:translate-x-1"
          />

        </Link>

      </div>

    </article>
  );
}

export default ServiceCard;