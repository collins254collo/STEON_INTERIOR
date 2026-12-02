import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const NAV_LINKS = [
  { href: "/design", label: "Design Services" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

const HOURS = [
  { day: "Mon - Fri", time: "9:00 AM - 6:00 PM" },
  { day: "Sat", time: "10:00 AM - 4:00 PM" },
  { day: "Sun", time: "Closed" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {/* Brand */}
          <div>
            <Link href="/" className="font-serif text-3xl font-semibold text-white">
              Steon<span className="text-amber-400">Interior</span>
            </Link>
            <p className="mt-4 max-w-sm leading-relaxed text-gray-300">
              We design homes and workplaces in Kenya, and choose, source and install every
              piece ourselves.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center justify-center min-h-12 px-7 rounded-full bg-amber-600 text-white font-semibold hover:bg-amber-700 transition"
            >
              Book a consultation
            </Link>
          </div>

          {/* Explore */}
          <nav aria-label="Footer">
            <h3 className="text-lg font-semibold text-white mb-6">Explore</h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-amber-400 transition">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">Get in touch</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-amber-400 mt-0.5 shrink-0" aria-hidden="true" />
                <span>Nairobi, Kenya</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-amber-400 shrink-0" aria-hidden="true" />
                <a href="tel:+254725887343" className="hover:text-amber-400 transition">
                  +254 725 887343
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-amber-400 shrink-0" aria-hidden="true" />
                <a
                  href="mailto:hello@steoninterior.com"
                  className="hover:text-amber-400 transition break-all"
                >
                  hello@steoninterior.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-amber-400 mt-0.5 shrink-0" aria-hidden="true" />
                <dl className="space-y-1">
                  {HOURS.map(({ day, time }) => (
                    <div key={day} className="flex gap-2">
                      <dt className="w-20 shrink-0">{day}:</dt>
                      <dd className={time === "Closed" ? "text-gray-400" : undefined}>{time}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-sm text-gray-400">
          <p>© {new Date().getFullYear()} SteonInterior. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-amber-400 transition">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-amber-400 transition">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}