
import {
  CalendarDays,
  Handshake,
  Zap,
  Truck,
} from "lucide-react";

const metrics = [
  {
    icon: CalendarDays,
    value: "8+",
    label: "Years of Experience",
    description: "Trusted since 2017",
    color: "green",
  },
  {
    icon: Handshake,
    value: "18",
    label: "Solar Brand Partners",
    description: "Leading solar companies",
    color: "orange",
  },
  {
    icon: Zap,
    value: "3–100 kW",
    label: "Solar Installations",
    description: "Homes to commercial projects",
    color: "blue",
  },
  {
    icon: Truck,
    value: "Pan-India",
    label: "Organic Delivery",
    description: "Traditional natural products",
    color: "green",
  },
];

function TrustMetrics() {
  return (
    <section className="relative z-10 bg-white">

      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">

          {metrics.map((metric, index) => {
            const Icon = metric.icon;

            const colorStyles = {
              green: {
                iconBg: "bg-green-100",
                iconColor: "text-green-700",
                valueColor: "text-green-700",
              },
              orange: {
                iconBg: "bg-orange-100",
                iconColor: "text-orange-600",
                valueColor: "text-orange-600",
              },
              blue: {
                iconBg: "bg-blue-100",
                iconColor: "text-blue-700",
                valueColor: "text-blue-700",
              },
            };

            const styles = colorStyles[metric.color];

            return (
              <div
                key={index}
                className="group rounded-2xl border border-slate-100 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6"
              >

                {/* Icon */}
                <div
                  className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${styles.iconBg}`}
                >
                  <Icon
                    size={24}
                    className={styles.iconColor}
                  />
                </div>

                {/* Metric */}
                <h3
                  className={`text-2xl font-extrabold tracking-tight sm:text-3xl ${styles.valueColor}`}
                >
                  {metric.value}
                </h3>

                {/* Label */}
                <p className="mt-2 text-sm font-semibold text-slate-800 sm:text-base">
                  {metric.label}
                </p>

                {/* Description */}
                <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">
                  {metric.description}
                </p>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}

export default TrustMetrics;