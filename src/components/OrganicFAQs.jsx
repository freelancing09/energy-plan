

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What is organic food?",
    answer:
      "Organic food is produced using farming practices that follow applicable organic production standards. Certification and production requirements vary by region and product.",
  },
  {
    question: "What are the benefits of growing vegetables at home?",
    answer:
      "Home gardening can provide access to freshly harvested herbs and vegetables, help develop gardening skills, and make better use of available space.",
  },
  {
    question: "Can I start a kitchen garden in a small space?",
    answer:
      "Yes. You can grow suitable herbs and vegetables in containers, balcony planters, terrace gardens, or small outdoor spaces. Plant selection depends on sunlight, space, and local conditions.",
  },
  {
    question: "What is composting?",
    answer:
      "Composting is the process of turning suitable organic materials, such as fruit and vegetable scraps and dry leaves, into a soil amendment through decomposition.",
  },
  {
    question: "How can I check whether a product is certified organic?",
    answer:
      "Check the product label and relevant certification details. In India, look for applicable organic certification information, such as NPOP or PGS-India, where relevant.",
  },
  {
    question: "Does Energy Plan deliver organic food across India?",
    answer:
      "Please contact Energy Plan to confirm currently available products, delivery locations, charges, and timelines.",
  },
];

export default function OrganicFAQs() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-green-50/60 py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-12 text-center">
          <span className="font-semibold uppercase tracking-wider text-green-700">
            Have Questions?
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
            Find answers to common questions about organic food,
            gardening, composting, and product availability.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl border border-green-100 bg-white shadow-sm"
            >
              <button
                type="button"
                onClick={() => toggleFAQ(index)}
                aria-expanded={openIndex === index}
                className="flex w-full items-center justify-between gap-4 p-5 text-left transition hover:bg-green-50 sm:p-6"
              >
                <span className="font-semibold text-slate-800">
                  {faq.question}
                </span>

                <ChevronDown
                  size={20}
                  className={`shrink-0 text-green-700 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="border-t border-green-100 px-5 py-5 text-sm leading-7 text-slate-600 sm:px-6">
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
