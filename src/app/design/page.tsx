import Image from "next/image";
import Link from "next/link";

const WHATSAPP_NUMBER = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "254725887343"
).replace(/\D/g, "");

const whatsappValid = /^\d{11,15}$/.test(WHATSAPP_NUMBER);
if (!whatsappValid) {
  console.error(
    `[Services] Invalid WhatsApp number "${WHATSAPP_NUMBER}". Use international format, digits only (e.g. 254712345678).`
  );
}

// If the number is bad, send people to the contact page instead of a broken link.
const whatsappHref = whatsappValid
  ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      "Hello! I'd like help choosing the right design service."
    )}`
  : "/contact";

const services = [
  {
    number: "01",
    title: "Residential Design",
    description:
      "Transform your home into a personalised sanctuary that reflects your style and lifestyle.",
    features: ["Space planning", "Colour consultation", "Furniture selection"],
    image: "/home.webp",
    alt: "Residential living room interior",
  },
  {
    number: "02",
    title: "Commercial Spaces",
    description:
      "Inspiring work environments that boost productivity and leave a lasting impression on clients.",
    features: ["Office design", "Retail spaces", "Restaurant interiors"],
    image: "/kitchen.jpg",
    alt: "Commercial interior space",
  },
  {
    number: "03",
    title: "Luxury Interiors",
    description:
      "Exclusive high-end solutions with premium materials and bespoke furniture.",
    features: ["Custom furniture", "Premium materials", "Exclusive designs"],
    image: "/home.webp",
    alt: "Luxury interior with bespoke furniture",
  },
];

const steps = [
  { title: "Consult", text: "Brief and budget" },
  { title: "Design", text: "Layouts and samples" },
  { title: "Source", text: "Order and track" },
  { title: "Install", text: "Styling and handover" },
];

const eyebrow = "text-sm font-semibold tracking-widest uppercase text-amber-700 mb-4";

export default function ServicesPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-24 pb-12 text-center">
        <p className={eyebrow}>Design services</p>
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight max-w-3xl mx-auto mb-6">
          Professional design for every kind of space
        </h1>
        <p className="text-xl text-gray-600 max-w-xl mx-auto">
          Beyond furniture, we plan, style and deliver complete interiors.
        </p>
      </section>

      {/* Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 space-y-20">
        {services.map((service, index) => (
          <div
            key={service.title}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            <div
              className={`relative h-[320px] sm:h-[380px] rounded-2xl overflow-hidden bg-gray-200 ${
                index % 2 === 1 ? "lg:order-2" : ""
              }`}
            >
              <Image
                src={service.image}
                alt={service.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>

            <div>
              <p className={eyebrow}>{service.number}</p>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {service.title}
              </h2>
              <p className="text-lg text-gray-600 mb-5">{service.description}</p>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 mb-8 text-gray-900 font-medium">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-600" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="inline-block px-8 py-4 bg-amber-600 text-white font-bold rounded-full hover:bg-amber-700 transition"
              >
                Book Consultation
              </Link>
            </div>
          </div>
        ))}
      </section>

      {/* Process */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">
            How a project runs
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <li key={step.title}>
                <div className="text-4xl font-bold text-amber-400 mb-2">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <p className="text-gray-300">
                  <span className="font-semibold text-white">{step.title}:</span>{" "}
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
            Not sure which service fits?
          </h2>
          <a
            href={whatsappHref}
            target={whatsappValid ? "_blank" : undefined}
            rel={whatsappValid ? "noopener noreferrer" : undefined}
            className="inline-flex items-center justify-center px-8 py-4 bg-[#25D366] text-gray-900 font-bold rounded-full hover:bg-[#1ebe5b] transition"
          >
            Ask us on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}