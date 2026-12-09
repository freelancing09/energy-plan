
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

const contactDetails = [
  {
    title: "Call Us",
    subtitle: "Talk directly with our team",
    value: "+91 91623 13786",
    href: "tel:+919162313786",
    icon: Phone,
    color: "bg-orange-50 text-orange-600",
  },
  {
    title: "WhatsApp",
    subtitle: "Quick enquiries and assistance",
    value: "Chat with us",
    href: "https://wa.me/919162313786",
    icon: MessageCircle,
    color: "bg-green-50 text-green-600",
  },
  {
    title: "Email Us",
    subtitle: "Send us your enquiry",
    value: "hasnainarij@gmail.com",
    href: "mailto: hasnainarij@gmail.com",
    icon: Mail,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Visit Our Office",
    subtitle: "Our business location",
    value: "Muzaffarpur, Bihar, India",
    href: "https://maps.google.com/?q=Anwari+Haweli+Sadpura+Milki+Mohallah+Ramna+Muzaffarpur+Bihar",
    icon: MapPin,
    color: "bg-purple-50 text-purple-600",
  },
];

const ContactInfo = () => {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-12 text-center">
          <span className="font-semibold uppercase tracking-wider text-green-600">
            Get In Touch
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            We'd Love to Hear From You
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Choose your preferred way to contact us.
            Our team is ready to help with your enquiries.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {contactDetails.map((item) => {
            const Icon = item.icon;

            return (
              <a
                key={item.title}
                href={item.href}
                target={item.title === "Visit Our Office" ? "_blank" : undefined}
                rel={item.title === "Visit Our Office" ? "noopener noreferrer" : undefined}
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-xl"
              >
                <div
                  className={`mb-5 flex h-14 w-14 items-center justify-center rounded-xl ${item.color}`}
                >
                  <Icon size={26} />
                </div>

                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <ArrowUpRight
                    size={18}
                    className="text-slate-400 transition group-hover:text-green-600"
                  />
                </div>

                <p className="mt-2 text-sm text-slate-500">
                  {item.subtitle}
                </p>

                <p className="mt-4 wrap-break-word font-semibold text-slate-800">
                  {item.value}
                </p>
              </a>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default ContactInfo;