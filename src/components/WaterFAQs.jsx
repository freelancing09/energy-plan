

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What is water treatment?",
    answer:
      "Water treatment is the process of improving water quality by removing unwanted impurities or contaminants. The appropriate treatment depends on the water source and its intended use.",
  },
  {
    question: "How do I know which water purifier I need?",
    answer:
      "The right system depends on your water source, water quality, daily consumption, and intended use. A water quality assessment can help identify a suitable solution.",
  },
  {
    question: "What is the difference between RO and UV purification?",
    answer:
      "RO uses a membrane to reduce dissolved substances and other impurities. UV uses ultraviolet light to inactivate many microorganisms. The best choice depends on your water quality.",
  },
  {
    question: "Is water testing necessary before installation?",
    answer:
      "Water testing is recommended because water quality varies by location and source. It helps determine which treatment technology is appropriate.",
  },
  {
    question: "How often should a water purifier be serviced?",
    answer:
      "Service frequency depends on the system, water quality, usage, and manufacturer's instructions. Regular maintenance helps keep the system working properly.",
  },
  {
    question: "Can rainwater be harvested for household use?",
    answer:
      "Yes. Rainwater can be collected and stored for suitable household uses. If it is intended for drinking, appropriate treatment and water quality testing are essential.",
  },
];

export default function WaterFAQs() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-blue-300 py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="mb-12 text-center">
          <span className="font-semibold uppercase tracking-wider text-blue-600">
            Common Questions
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Find answers to common questions about water purification,
            treatment systems, and rainwater harvesting.
          </p>
        </div>

        {/* FAQ accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
            >
              <button
                type="button"
                onClick={() => toggleFAQ(index)}
                aria-expanded={openIndex === index}
                className="flex w-full items-center justify-between gap-4 p-5 text-left transition hover:bg-blue-50 sm:p-6"
              >
                <span className="font-semibold text-slate-800">
                  {faq.question}
                </span>

                <ChevronDown
                  size={20}
                  className={`shrink-0 text-blue-600 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="border-t border-slate-100 px-5 py-5 text-sm leading-7 text-slate-600 sm:px-6">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
