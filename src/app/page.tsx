"use client";

import { useState, useEffect } from "react";
import {
  ArrowRight,
  Award,
  Home as HomeIcon,
  Palette,
  CheckCircle,
  Star,
  ShoppingBag,
  Search,
  X,
  Truck,
  Shield,
  RotateCcw,
  Headphones,
  MessageCircle,
} from "lucide-react";

const WHATSAPP_NUMBER = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "254725887343"
).replace(/\D/g, "");

const isValidWhatsAppNumber = (num: string) => /^\d{11,15}$/.test(num);

function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

type Product = {
  id: number;
  name: string;
  price: number;
  originalPrice: number | null;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  badge: string | null;
  colors: string[];
  inStock: boolean;
  description: string;
};

export default function EnhancedInteriorEcommerce() {
  const [cartItems, setCartItems] = useState<(Product & { quantity: number })[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [waError, setWaError] = useState<string | null>(null);

  // Auto-dismiss the error banner after a few seconds
  useEffect(() => {
    if (!waError) return;
    const t = setTimeout(() => setWaError(null), 6000);
    return () => clearTimeout(t);
  }, [waError]);

  /**
   * Opens WhatsApp with a prefilled message.
   * Surfaces visible errors instead of failing silently.
   */
  const openWhatsApp = (message: string) => {
    if (!isValidWhatsAppNumber(WHATSAPP_NUMBER)) {
      console.error(
        `[WhatsApp] Invalid number "${WHATSAPP_NUMBER}". Use international format, digits only (e.g. 254712345678).`
      );
      setWaError(
        "WhatsApp isn't configured correctly yet. Please use the contact page instead."
      );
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

  // const handleProductOrder = (product: { id: number; name: string; price: number }) => {
  //   const link =
  //     typeof window !== "undefined"
  //       ? `${window.location.origin}/product/${product.id}`
  //       : `/product/${product.id}`;
  //   openWhatsApp(
  //     `Hello! I'm interested in ordering:\n\n` +
  //       `*${product.name}*\n` +
  //       `Price: KSH ${product.price.toLocaleString()}\n` +
  //       `Link: ${link}\n\n` +
  //       `Is it available?`
  //   );
  // };

  const handleServiceInquiry = (service: { title: string; price: string }) =>
    openWhatsApp(
      `Hello! I'd like to book a consultation for *${service.title}* (${service.price}). ` +
        `Could we discuss availability?`
    );

  const products = [
    {
      id: 1,
      name: "Modern Velvet Sofa",
      price: 10000,
      image: "/kitchen.jpg",
      rating: 4.8,
      description: "Luxurious velvet upholstery with comfortable seating",
    },
    {
      id: 2,
      name: "Scandinavian Dining Table",
      price: 10000,
      image: "/home.webp",
      rating: 4.9,
      description: "Solid oak wood construction with minimalist design",
    },
    {
      id: 3,
      name: "Contemporary Floor Lamp",
      price: 10000,
      image: "/home.webp",
      rating: 4.7,
      description: "Adjustable LED lighting with sleek metal finish",
    },
    {
      id: 4,
      name: "Luxury Armchair",
      price: 10000,
      image: "/home.webp",
      rating: 4.6,
      description: "Ergonomic design with premium leather upholstery",
    },
    {
      id: 5,
      name: "Glass Coffee Table",
      price: 10000,
      image: "/home.webp",
      rating: 4.5,
      description: "Tempered glass top with chrome metal base",
    },
    {
      id: 6,
      name: "Wooden Bookshelf",
      price: 10000,
      image: "/home.webp",
      rating: 4.8,
      description: "Multi-tier storage with natural wood finish",
    },
  ];

  const services = [
    {
      icon: <HomeIcon className="h-8 w-8 text-amber-600" />,
      title: "Residential Design",
      description:
        "Transform your home into a personalized sanctuary that reflects your unique style and lifestyle needs.",
      features: ["Space Planning", "Color Consultation", "Furniture Selection"],
      // price: "From $150/hr",
    },
    {
      icon: <Palette className="h-8 w-8 text-amber-600" />,
      title: "Commercial Spaces",
      description:
        "Create inspiring work environments that boost productivity and leave lasting impressions on clients.",
      features: ["Office Design", "Retail Spaces", "Restaurant Interiors"],
      // price: "From $200/hr",
    },
    {
      icon: <Award className="h-8 w-8 text-amber-600" />,
      title: "Luxury Interiors",
      description:
        "Exclusive high-end design solutions with premium materials and bespoke furniture selections.",
      features: ["Custom Furniture", "Premium Materials", "Exclusive Designs"],
      // price: "From $300/hr",
    },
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
      content:
        "The quality exceeded my expectations. Fast delivery and excellent customer service made the experience seamless.",
      rating: 5,
      verified: true,
    },
    {
      name: "Collins Njogu",
      role: "Business Owner",
      content:
        "Professional design consultation helped us create the perfect office space. Our productivity has increased significantly.",
      rating: 5,
      verified: true,
    },
    {
      name: "Emmanuel Ambundo",
      role: "Interior Designer",
      content:
        "As a professional, I appreciate the quality and variety. My clients love the pieces I source from here.",
      rating: 5,
      verified: true,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[70vh] bg-gradient-to-r from-gray-900 to-gray-700 flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('/api/placeholder/1200/600')" }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Curated Design.
            <br />
            <span className="text-amber-400">Delivered.</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Shop premium furniture and décor from award-winning designers, or book a
            consultation to transform your space.
          </p>
          {/* <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/shop"
              className="px-8 py-4 bg-amber-600 text-white font-bold rounded-full hover:bg-amber-700 transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShoppingBag className="h-5 w-5" />
              Shop Collection
            </a>
            <button
              onClick={handleGeneralChat}
              className="px-8 py-4 bg-[#25D366] text-white font-bold rounded-full hover:bg-[#1ebe5b] transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Chat on WhatsApp
            </button>
            <a href="/contact">
              <button className="px-8 py-4 border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-gray-900 transition cursor-pointer">
                Book Consultation
              </button>
            </a>
          </div> */}
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-8 bg-gray-50 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col items-center">
              <Truck className="h-8 w-8 text-amber-600 mb-2" />
              <span className="font-bold text-gray-900">Free Delivery</span>
              <span className="text-sm text-gray-600">Orders over $500</span>
            </div>
            <div className="flex flex-col items-center">
              <Shield className="h-8 w-8 text-amber-600 mb-2" />
              <span className="font-bold text-gray-900">Secure Payment</span>
              <span className="text-sm text-gray-600">SSL encrypted</span>
            </div>
            <div className="flex flex-col items-center">
              <RotateCcw className="h-8 w-8 text-amber-600 mb-2" />
              <span className="font-bold text-gray-900">Easy Returns</span>
              <span className="text-sm text-gray-600">30-day policy</span>
            </div>
            <div className="flex flex-col items-center">
              <Headphones className="h-8 w-8 text-amber-600 mb-2" />
              <span className="font-bold text-gray-900">Expert Support</span>
              <span className="text-sm text-gray-600">Design consultation</span>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Premium Collection</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Where design meets emotion - discover furniture that inspires the way you live.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-100"
              >
                {/* Product Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300" />
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <div className="mb-3">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-amber-600 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(product.rating)
                              ? "text-amber-400 fill-amber-400"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600 font-medium">{product.rating}</span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-2xl font-bold text-gray-900">
                      KSH{product.price.toLocaleString()}
                    </div>
                  </div>

                  {/* WhatsApp Order */}
                  {/* <button
                    onClick={() => handleProductOrder(product)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#25D366] text-white font-semibold rounded-lg hover:bg-[#1ebe5b] transition cursor-pointer"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    Order on WhatsApp
                  </button> */}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Design Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Beyond furniture, we offer professional interior design services to transform your space
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center justify-between mb-4">
                  {service.icon}
                  {/* <span className="text-2xl font-bold text-amber-600">{service.price}</span> */}
                </div>
                <h3 className="text-xl font-bold text-gray-600 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-700">
                      <CheckCircle className="h-4 w-4 text-amber-500 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="space-y-3">
                  <a href="/contact" className="block">
                    <button className="w-full px-6 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition cursor-pointer">
                      Book Consultation
                    </button>
                  </a>
                  {/* <button
                    onClick={() => handleServiceInquiry(service)}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366] text-white rounded-lg hover:bg-[#1ebe5b] transition cursor-pointer"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    Inquire on WhatsApp
                  </button> */}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((stat, i) => (
              <div key={i} className="p-6">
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
            {testimonials.map((testimonial, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, j) => (
                      <Star key={j} className="h-5 w-5 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  {testimonial.verified && (
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                      Verified Purchase
                    </span>
                  )}
                </div>

                <p className="text-gray-700 italic mb-6">"{testimonial.content}"</p>

                <div className="flex items-center">
                  <div className="bg-amber-500 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg mr-4">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="absolute right-0 top-0 h-full w-80 bg-white shadow-xl">
            <div className="p-6">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-bold">Menu</h3>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded"
                  aria-label="Close menu"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-4">
                <a href="#" className="block py-3 px-4 text-gray-900 hover:bg-gray-100 rounded">Shop All</a>
                <a href="#" className="block py-3 px-4 text-gray-900 hover:bg-gray-100 rounded">Furniture</a>
                <a href="#" className="block py-3 px-4 text-gray-900 hover:bg-gray-100 rounded">Lighting</a>
                <a href="#" className="block py-3 px-4 text-gray-900 hover:bg-gray-100 rounded">Decor</a>
                <a href="#" className="block py-3 px-4 text-gray-900 hover:bg-gray-100 rounded">Design Services</a>
                <a href="#" className="block py-3 px-4 text-gray-900 hover:bg-gray-100 rounded">Sale</a>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleGeneralChat();
                  }}
                  className="w-full flex items-center gap-2 py-3 px-4 bg-[#25D366] text-white rounded hover:bg-[#1ebe5b]"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Chat on WhatsApp
                </button>
              </div>

              <div className="mt-8 pt-8 border-t">
                <div className="relative mb-4">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating WhatsApp Button */}
      <button
        onClick={handleGeneralChat}
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-6 right-6 z-40 group flex items-center gap-3 bg-[#25D366] text-white pl-4 pr-4 py-4 rounded-full shadow-lg hover:shadow-2xl hover:bg-[#1ebe5b] transition-all cursor-pointer"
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
          <button
            onClick={() => setWaError(null)}
            aria-label="Dismiss"
            className="shrink-0 hover:opacity-80"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}