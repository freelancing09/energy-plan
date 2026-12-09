

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What is a solar energy system?",
    answer:
      "A solar energy system uses solar panels to convert sunlight into electricity. Depending on the setup, it can supply power directly, export electricity to the grid or store energy in batteries.",
  },
  {
    question: "How much does a solar installation cost?",
    answer:
      "The cost depends on system capacity, equipment, installation requirements and the type of system. Contact Energy Plan for a quotation based on your requirements.",
  },
  {
    question: "Can I install solar panels at my home?",
    answer:
      "Yes. Residential solar systems can be designed for suitable rooftops. The available space, roof condition, sunlight exposure and electricity consumption should be assessed first.",
  },
  {
    question: "What is the difference between on-grid and off-grid solar?",
    answer:
      "An on-grid system is connected to the electricity grid, while an off-grid system operates independently and generally uses batteries for energy storage.",
  },
  {
    question: "Do solar panels work on cloudy days?",
    answer:
      "Solar panels can still generate electricity on cloudy days, but their output is generally lower than on sunny days.",
  },
  {
    question: "How can I get started with Energy Plan?",
    answer:
      "Contact our team through the website or WhatsApp. Share your location and electricity requirements so we can discuss the next steps.",
  },
];

export default function SolarFAQs() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-12 text-center">
          <span className="font-semibold uppercase tracking-wider text-green-600">
            FAQs
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Find answers to common questions about solar energy and
            installation.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-xl border border-slate-200"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  aria-controls={`solar-faq-answer-${index}`}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left transition hover:bg-green-50"
                >
                  <span className="font-semibold text-slate-900">
                    {faq.question}
                  </span>

                  <ChevronDown
                    size={21}
                    className={`shrink-0 text-green-600 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    id={`solar-faq-answer-${index}`}
                    className="border-t border-slate-100 px-5 py-5 leading-7 text-slate-600"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
