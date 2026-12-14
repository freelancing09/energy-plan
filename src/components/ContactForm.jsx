
import { useState } from "react";
import { Send, Mail } from "lucide-react";

const ContactForm = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSubmitted(false);
    setError("");

    // EmailJS integration will be added here.
    // Do not show success until the email is actually sent.
    setError("Email service is not configured yet. Please try again later.");
  };

  return (
    <section
      id="enquiry-form"
      className="bg-slate-50 py-20"
    >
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
              Fill out the form with your contact details and project
              requirements. Our team will receive your enquiry by email
              and get back to you.
            </p>

            {/* Highlight Card */}
            <div className="mt-8 rounded-2xl bg-green-50 p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-700">
                  <Mail size={24} />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    Email Enquiry Support
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Share your requirements through the form.
                    Our team can review your enquiry and respond by email.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-3 text-sm text-slate-600">
              <p>✓ Tell us which service you need</p>
              <p>✓ Share your project requirements</p>
              <p>✓ Receive a response from our team by email</p>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-2xl border border-slate-200 bg-green-100 p-6 shadow-sm sm:p-8">
            <h3 className="mb-6 text-2xl font-bold text-slate-900">
              Send an Enquiry
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Name */}
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-700">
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
                <label htmlFor="phone" className="mb-2 block text-sm font-medium text-slate-700">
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
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">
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
                <label htmlFor="service" className="mb-2 block text-sm font-medium text-slate-700">
                  Interested Service *
                </label>
                <select
                  id="service"
                  name="service"
                  required
                  defaultValue=""
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
                >
                  <option value="" disabled>Select a service</option>
                  <option value="Solar Energy">Solar Energy</option>
                  <option value="Water Treatment">Water Treatment</option>
                  <option value="Organic Food & Gardening">Organic Food & Gardening</option>
                  <option value="Plan AD & Events">Plan AD & Events</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-700">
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
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-6 py-3.5 font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send size={18} />
                {loading ? "Sending..." : "Send Enquiry"}
              </button>

              {/* Success */}
              {submitted && (
                <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                  Your enquiry has been sent successfully. Thank you for contacting Energy Plan!
                </p>
              )}

              {/* Error */}
              {error && (
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                  {error}
                </p>
              )}

              <p className="text-center text-xs leading-5 text-slate-500">
                Your information will be used to respond to your enquiry.
              </p>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactForm;
