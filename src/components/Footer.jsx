
import {
  Sun,
  Phone,
  Mail,
  MapPin,
  // Facebook,
  // Instagram,
} from "lucide-react";

import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-slate-950 text-white">

      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* Company */}
          <div>

            <div className="flex items-center gap-3">

              <div className="rounded-xl bg-green-800 p-3">
                <Sun className="text-orange-400" size={26} />
              </div>

              <div>
                <h2 className="text-xl font-bold">
                  ENERGY PLAN
                </h2>

                <p className="text-sm text-slate-400">
                  Sustainable Living Solutions
                </p>
              </div>

            </div>

            <p className="mt-5 text-sm leading-7 text-slate-400">
              A trusted partner for sustainable energy,
              clean water, organic food and a better future.
              Bringing practical eco-friendly solutions
              to homes and businesses.
            </p>

          </div>

          {/* Quick links */}
          <div>

            <h3 className="mb-5 font-semibold text-white">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 text-sm text-slate-400">

              <Link to="/" className="hover:text-green-400">
                Home
              </Link>

              <Link to="/about" className="hover:text-green-400">
                About Us
              </Link>

              <Link to="/projects" className="hover:text-green-400">
                Our Works
              </Link>

              <Link to="/contact" className="hover:text-green-400">
                Contact Us
              </Link>

            </div>

          </div>

          {/* Services */}
          <div>

            <h3 className="mb-5 font-semibold text-white">
              Our Solutions
            </h3>

            <div className="flex flex-col gap-3 text-sm text-slate-400">

              <Link to="/solar" className="hover:text-green-400">
                Solar Energy
              </Link>

              <Link to="/water" className="hover:text-green-400">
                Water Treatment
              </Link>

              <Link to="/organic" className="hover:text-green-400">
                Organic Food
              </Link>

              <Link to="/organic" className="hover:text-green-400">
                Rooftop Gardening
              </Link>
              <Link to="/advertising-events" className="hover:text-green-400">
                Plan AD & Events
              </Link>

            </div>

          </div>

          {/* Contact */}
          <div>

            <h3 className="mb-5 font-semibold text-white">
              Contact Us
            </h3>

            <div className="flex flex-col gap-4 text-sm text-slate-400">

              <a
                href="tel:+919162313786"
                className="flex items-start gap-3 hover:text-green-400"
              >
                <Phone size={18} className="shrink-0" />
                +91 9162313786
              </a>

              <a
                href="mailto:hasnainarij@gmail.com"
                className="flex items-start gap-3 hover:text-green-400"
              >
                <Mail size={18} className="shrink-0" />
                hasnainarij@gmail.com
              </a>

              

              <div className="flex items-start gap-3">
                <MapPin size={18} className="shrink-0" />

                <p>
                  Anwari Haweli / Anwari Lodge,
                  Sadpura, Milki Mohallah,
                  Post Ramna, Muzaffarpur,
                  Bihar, India
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* Bottom section */}
        <div className="mt-12 border-t border-slate-800 pt-6">

          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

            <p className="text-sm text-slate-500">
              © {new Date().getFullYear()} Energy Plan.
              All rights reserved.
            </p>

            <p className="text-sm text-slate-500">
              A greener tomorrow begins today 🌱
            </p>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;