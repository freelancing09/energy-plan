

import { Phone, MessageCircle } from "lucide-react";

function FloatingContact() {
  const phoneNumber = "919162313786";

  const message = encodeURIComponent(
    "Hello Energy Plan, I would like to know more about your sustainable solutions."
  );

  const whatsappUrl =
    `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <div className="fixed bottom-5 right-4 z-50 flex flex-col gap-3">

      {/* WhatsApp */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Energy Plan on WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-white shadow-lg transition hover:scale-110 hover:bg-green-700"
      >
        {/* WhatsApp icon approximation using message icon */}
        {/* <span className="text-2xl font-bold">W</span> */}
        <MessageCircle size={26} />
      </a>

      {/* Phone */}
      <a
        href="tel:+919162313786"
        aria-label="Call Energy Plan"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-orange-500 text-white shadow-lg transition hover:scale-110 hover:bg-orange-600"
      >
        <Phone size={23} />
      </a>

    </div>
  );
}

export default FloatingContact;