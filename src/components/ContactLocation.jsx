
import { MapPin, Navigation, Clock } from "lucide-react";

const ContactLocation = () => {
  const address =
    "Anwari Haweli, Sadpura, Milki Mohallah, Post Ramna, Muzaffarpur, Bihar, India";

  const mapUrl =
    "https://maps.app.goo.gl/HmrVsvAEXjgNaSvy8?g_st=iw";

  const embedUrl =
    "https://maps.google.com/maps?q=Anwari%20Haweli%2C%20Sadpura%2C%20Milki%20Mohallah%2C%20Ramna%2C%20Muzaffarpur%2C%20Bihar&t=&z=15&ie=UTF8&iwloc=&output=embed";

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-12 text-center">
          <span className="font-semibold uppercase tracking-wider text-green-600">
            Our Location
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Visit Energy Plan
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Connect with us and discuss your sustainable energy
            and environmental solution requirements.
          </p>
        </div>

        {/* Content */}
        <div className="grid overflow-hidden rounded-2xl border border-slate-200 lg:grid-cols-2">

          {/* Map */}
          <div className="min-h-[350px] lg:min-h-[450px]">
            <iframe
              src={embedUrl}
              title="Energy Plan Office Location"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "350px" }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center bg-slate-50 p-8 sm:p-10 lg:p-12">

            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-green-100 text-green-700">
              <MapPin size={28} />
            </div>

            <h3 className="text-2xl font-bold text-slate-900">
              Energy Plan Office
            </h3>

            <p className="mt-4 leading-7 text-slate-600">
              {address}
            </p>

            {/* Address */}
            <div className="mt-8 flex items-start gap-4">
              <MapPin className="mt-1 shrink-0 text-green-600" size={22} />

              <div>
                <h4 className="font-semibold text-slate-900">
                  Office Address
                </h4>

                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Sadpura, Milki Mohalla, Muzaffarpur, Bihar, India
                </p>
              </div>
            </div>

            {/* Working Hours Placeholder */}
            <div className="mt-6 flex items-start gap-4">
              <Clock className="mt-1 shrink-0 text-green-600" size={22} />

              <div>
                <h4 className="font-semibold text-slate-900">
                  Business Hours
                </h4>

                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Please contact us to confirm availability
                  before visiting.
                </p>
              </div>
            </div>

            {/* Directions Button */}
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-fit items-center gap-2 rounded-lg bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
            >
              <Navigation size={18} />
              Get Directions
            </a>

          </div>
        </div>

      </div>
    </section>
  );
};

export default ContactLocation;