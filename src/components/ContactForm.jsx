
import { useState } from "react";
import { Send, MessageCircle } from "lucide-react";

const ContactForm = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const name = formData.get("name");
    const phone = formData.get("phone");
    const email = formData.get("email");
    const service = formData.get("service");
    const message = formData.get("message");

    const whatsappMessage = `
Hello Energy Plan!

I would like to enquire about your services.

Name: ${name}
Phone: ${phone}
Email: ${email}
Service: ${service}

Message:
${message}
    `;

    const whatsappLink = `https://wa.me/919162313786?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappLink, "_blank");

    setSubmitted(true);
    e.target.reset();
  };

  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* Left Content */}
          <div>
            <span className="font-semibold uppercase tracking-wider text-green-600">
              Contact Form
            </span>

            <h2 className="mt-3 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
              Tell Us About Your
              <span className="text-green-600"> Requirements</span>
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Fill out the form with your details and requirements.
              Your enquiry will be prepared in WhatsApp so you can
              send it directly to our team.
            </p>

            {/* Highlight Card */}
            <div className="mt-8 rounded-2xl bg-green-50 p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-700">
                  <MessageCircle size={24} />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    Quick WhatsApp Communication
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Your form details will be formatted into a message
                    for easy communication with our team.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-3 text-sm text-slate-600">
              <p>✓ Tell us what solution you're looking for</p>
              <p>✓ Share your project requirements</p>
              <p>✓ Get in touch directly through WhatsApp</p>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

            <h3 className="mb-6 text-2xl font-bold text-slate-900">
              Send an Enquiry
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Full Name *
                </label>

                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your full name"
                  required
                  minLength={2}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
                />
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Phone Number *
                </label>

                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="10-digit mobile number"
                  pattern="[6-9][0-9]{9}"
                  title="Enter a valid 10-digit Indian mobile number"
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Email Address *
                </label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="you@example.com"
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
                />
              </div>

              {/* Service */}
              <div>
                <label
                  htmlFor="service"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Interested Service *
                </label>

                <select
                  id="service"
                  name="service"
                  required
                  defaultValue=""
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
                >
                  <option value="" disabled>
                    Select a service
                  </option>

                  <option value="Solar Energy">
                    Solar Energy
                  </option>

                  <option value="Water Treatment">
                    Water Treatment
                  </option>

                  <option value="Organic Food">
                    Organic Food
                  </option>

                  <option value="Gardening">
                    Gardening
                  </option>

                  <option value="Other">
                    Other
                  </option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Your Message *
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  placeholder="Tell us about your requirements..."
                  required
                  minLength={10}
                  className="w-full resize-y rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-6 py-3.5 font-semibold text-white transition hover:bg-green-700"
              >
                <Send size={18} />
                Send Enquiry via WhatsApp
              </button>

              {/* Success Message */}
              {submitted && (
                <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                  Your WhatsApp message has been prepared.
                  Please send it in WhatsApp to complete your enquiry.
                </p>
              )}

              <p className="text-center text-xs leading-5 text-slate-500">
                Your enquiry will open in WhatsApp. You must press
                Send there to submit it to our team.
              </p>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactForm;