"use client";

import { useState, useEffect } from "react";
import { CheckCircle, Star, Home as HomeIcon, Palette, Award, X } from "lucide-react";

const WHATSAPP_NUMBER = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "254725887343"
).replace(/\D/g, "");

const isValidWhatsAppNumber = (num: string) => /^\d{11,15}$/.test(num);

function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const products = [
  { id: 1, name: "Modern Velvet Sofa", price: 10000, image: "/kitchen.jpg", rating: 4.8, description: "Luxurious velvet upholstery with comfortable seating" },
  { id: 2, name: "Scandinavian Dining Table", price: 10000, image: "/home.webp", rating: 4.9, description: "Solid oak wood construction with minimalist design" },
  { id: 3, name: "Contemporary Floor Lamp", price: 10000, image: "/home.webp", rating: 4.7, description: "Adjustable LED lighting with sleek metal finish" },
  { id: 4, name: "Luxury Armchair", price: 10000, image: "/home.webp", rating: 4.6, description: "Ergonomic design with premium leather upholstery" },
  { id: 5, name: "Glass Coffee Table", price: 10000, image: "/home.webp", rating: 4.5, description: "Tempered glass top with chrome metal base" },
  { id: 6, name: "Wooden Bookshelf", price: 10000, image: "/home.webp", rating: 4.8, description: "Multi-tier storage with natural wood finish" },
];

const services = [
  {
    icon: <HomeIcon className="h-8 w-8 text-amber-600" />,
    title: "Residential Design",
    description: "Transform your home into a personalized sanctuary that reflects your unique style and lifestyle needs.",
    features: ["Space Planning", "Color Consultation", "Furniture Selection"],
  },
  {
    icon: <Palette className="h-8 w-8 text-amber-600" />,
    title: "Commercial Spaces",
    description: "Create inspiring work environments that boost productivity and leave lasting impressions on clients.",
    features: ["Office Design", "Retail Spaces", "Restaurant Interiors"],
  },
  {
    icon: <Award className="h-8 w-8 text-amber-600" />,
    title: "Luxury Interiors",
    description: "Exclusive high-end design solutions with premium materials and bespoke furniture selections.",
    features: ["Custom Furniture", "Premium Materials", "Exclusive Designs"],
  },
];

const steps = [
  { title: "Consult", text: "We visit, listen and agree the brief and budget." },
  { title: "Design", text: "Layouts, mood boards and material samples for approval." },
  { title: "Source", text: "We order, build and track every piece to delivery." },
  { title: "Install", text: "Styling and handover, so you move straight in." },
];

const stats = [
  { number: "2,500+", label: "Products Available" },
  { number: "5+", label: "Years Experience" },
  { number: "98%", label: "Client Satisfaction" },
  { number: "5+", label: "Design Awards" },
];

const testimonials = [
  {
    name: "Nancy Waithira",
    role: "Homeowner",
    content: "The quality exceeded my expectations. Fast delivery and excellent customer service made the experience seamless.",
    rating: 5,
    verified: true,
  },
  {
    name: "Collins Njogu",
    role: "Business Owner",
    content: "Professional design consultation helped us create the perfect office space. Our productivity has increased significantly.",
    rating: 5,
    verified: true,
  },
  {
    name: "Emmanuel Ambundo",
    role: "Interior Designer",
    content: "As a professional, I appreciate the quality and variety. My clients love the pieces I source from here.",
    rating: 5,
    verified: true,
  },
];

export default function EnhancedInteriorEcommerce() {
  const [waError, setWaError] = useState<string | null>(null);

  // Auto-dismiss the error banner after a few seconds
  useEffect(() => {
    if (!waError) return;
    const t = setTimeout(() => setWaError(null), 6000);
    return () => clearTimeout(t);
  }, [waError]);

  /** Opens WhatsApp with a prefilled message. Errors are shown, never silent. */
  const openWhatsApp = (message: string) => {
    if (!isValidWhatsAppNumber(WHATSAPP_NUMBER)) {
      console.error(
        `[WhatsApp] Invalid number "${WHATSAPP_NUMBER}". Use international format, digits only (e.g. 254712345678).`
      );
      setWaError("WhatsApp isn't configured correctly yet. Please use the contact page instead.");
      return;
    }

    try {
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      const win = window.open(url, "_blank", "noopener,noreferrer");
      if (!win) {
        // Popup blocked – fall back to same-tab navigation
        window.location.href = url;
      }
    } catch (err) {
      console.error("[WhatsApp] Failed to open chat:", err);
      setWaError("Couldn't open WhatsApp. Please try again or use the contact page.");
    }
  };

  const handleGeneralChat = () =>
    openWhatsApp("Hello! I'd like to learn more about your furniture and design services.");

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-r from-gray-900 to-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sm font-semibold tracking-widest uppercase text-amber-400 mb-4">
              Interior design studio · Kenya
            </p>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Rooms that feel
              <br />
              like <span className="text-amber-400">you.</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-lg">
              We design homes and workplaces around how you live, with furniture and finishes
              chosen, sourced and installed by one team.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="/contact"
                className="px-8 py-4 bg-amber-600 text-white font-bold rounded-full hover:bg-amber-700 transition text-center"
              >
                Start your project
              </a>
              <a
                href="#collection"
                className="px-8 py-4 border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-gray-900 transition text-center"
              >
                See the collection
              </a>
            </div>
          </div>

          {/* Arch image */}
          <div className="relative h-[420px] lg:h-[520px] rounded-t-[200px] rounded-b-2xl overflow-hidden bg-gray-600">
            <img src="/home.webp" alt="Living room interior" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent" />
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold tracking-widest uppercase text-amber-600 mb-3">
            What we do
          </p>
          <h2 className="text-4xl font-bold text-gray-900 mb-12 max-w-xl">
            Design services, start to finish
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-gray-700">
                      <CheckCircle className="h-4 w-4 text-amber-500 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href="/contact"
                  className="block w-full text-center px-6 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition"
                >
                  Book Consultation
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collection */}
      <section id="collection" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold tracking-widest uppercase text-amber-600 mb-3">
            The collection
          </p>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Premium Collection</h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl">
            Where design meets emotion - discover furniture that inspires the way you live.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <a
                key={product.id}
                href={`/product/${product.id}`}
                className="group block"
              >
                <div className="overflow-hidden rounded-2xl mb-4 bg-gray-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-amber-600 transition-colors">
                  {product.name}
                </h3>
                <p className="text-gray-600 text-sm mt-1 mb-3">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-gray-900">
                    KSH {product.price.toLocaleString()}
                  </span>
                  <span className="flex items-center gap-1 text-sm text-gray-600 font-medium">
                    <Star className="h-4 w-4 text-amber-400 fill-amber-400" />
                    {product.rating}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold tracking-widest uppercase text-amber-400 mb-3">
            How we work
          </p>
          <h2 className="text-4xl font-bold text-white mb-12">Four steps to a finished room</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={step.title}>
                <div className="text-4xl font-bold text-amber-400 mb-2">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                <p className="text-gray-300">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((stat) => (
              <div key={stat.label} className="p-6">
                <div className="text-4xl font-bold text-amber-600 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
            <p className="text-xl text-gray-600">Real reviews from verified customers</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white p-8 rounded-2xl shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex">
                    {[...Array(t.rating)].map((_, j) => (
                      <Star key={j} className="h-5 w-5 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  {t.verified && (
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                      Verified Purchase
                    </span>
                  )}
                </div>
                <p className="text-gray-700 italic mb-6">"{t.content}"</p>
                <div className="flex items-center">
                  <div className="bg-amber-500 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg mr-4">
                    {t.name[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{t.name}</h4>
                    <p className="text-sm text-gray-600">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-20 bg-amber-600">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to change the way your space feels?
          </h2>
          <p className="text-amber-100 text-lg mb-8">
            Free initial consultation. We reply within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="px-8 py-4 bg-white text-amber-700 font-bold rounded-full hover:bg-gray-100 transition"
            >
              Book a consultation
            </a>
            <button
              onClick={handleGeneralChat}
              className="px-8 py-4 bg-[#25D366] text-white font-bold rounded-full hover:bg-[#1ebe5b] transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Chat on WhatsApp
            </button>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <button
        onClick={handleGeneralChat}
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-6 right-6 z-40 group flex items-center gap-3 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:shadow-2xl hover:bg-[#1ebe5b] transition-all cursor-pointer"
      >
        <WhatsAppIcon className="h-7 w-7" />
        <span className="hidden group-hover:inline text-sm font-semibold whitespace-nowrap">
          Chat with us
        </span>
      </button>

      {/* WhatsApp Error Banner */}
      {waError && (
        <div
          role="alert"
          className="fixed bottom-24 right-6 z-50 max-w-xs bg-red-600 text-white text-sm px-4 py-3 rounded-lg shadow-lg flex items-start gap-3"
        >
          <span className="flex-1">{waError}</span>
          <button onClick={() => setWaError(null)} aria-label="Dismiss" className="shrink-0 hover:opacity-80">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}