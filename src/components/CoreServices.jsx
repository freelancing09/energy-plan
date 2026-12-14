import ServiceCard from "./ServiceCard";

function CoreServices() {
  const services = [
    {
      title: "Solar Energy Solutions",

      description:
        "Reduce electricity costs and embrace clean energy with affordable solar solutions designed for homes, shops, hospitals and businesses.",

      image:
        "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80",

      link: "/solar",

      theme: "orange",

      features: [
        "On-grid and off-grid systems",
        "Solar DC solutions",
        "Residential to commercial",
      ],
    },

    {
      title: "Water Treatment & Conservation",

      description:
        "Discover practical water solutions including rainwater harvesting, wastewater recycling and natural water purification methods.",

      image:
        "https://images.unsplash.com/photo-1530053969600-caed2596d242?auto=format&fit=crop&w=900&q=80",

      link: "/water",

      theme: "blue",

      features: [
        "Rainwater harvesting",
        "Water recycling",
        "Water quality assessment",
      ],
    },

    {
      title: "Organic Food & Gardening",

      description:
        "Grow healthier food at home with rooftop gardens, balcony farming, medicinal plants and naturally sourced traditional products.",

      image:
        "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=80",

      link: "/organic",

      theme: "green",

      features: [
        "Rooftop & balcony gardening",
        "Medicinal plant gardens",
        "Natural food products",
      ],
    },

    {
      title: "Plan AD & Events",

      description:
        "Build brand visibility through creative advertising, promotional videos, social media campaigns, outdoor hoardings, digital boards and event branding.",

      image:
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80",

      link: "/advertising-events",

      theme: "green",

      features: [
        "Digital Ads, Reels & Videos",
        "Outdoor Hoardings & Digital Boards",
        "Event Promotion & Branding",
      ],
    },

  ];

  return (
    <section className="bg-slate-50 py-20">

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">

          <span className="inline-flex rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
            Our Solutions
          </span>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">

            Sustainable Solutions
            <span className="block text-green-700">
              for Everyday Living
            </span>

          </h2>

          <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
            From clean energy and pure water to organic living,
            creative advertising and event promotion, we help
            families and businesses explore practical solutions.
          </p>

        </div>

        {/* Service cards */}
        <div className="mt-14 grid gap-8 sm:grid-cols-2 xl:grid-cols-4">

          {services.map((service) => (
            <ServiceCard
              key={service.title}
              title={service.title}
              description={service.description}
              image={service.image}
              link={service.link}
              theme={service.theme}
              features={service.features}
            />
          ))}

        </div>

      </div>

    </section>
  );
}

export default CoreServices;