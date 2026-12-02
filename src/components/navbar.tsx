"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/design", label: "Design Services" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[76px] gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="font-serif text-2xl font-semibold text-gray-900 hover:opacity-80 transition"
          >
            Steon<span className="text-amber-700">Interior</span>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden md:flex items-center gap-8 text-[15px] font-medium" aria-label="Main">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`transition ${
                  isActive(link.href)
                    ? "text-amber-700"
                    : "text-gray-900 hover:text-amber-700"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <Link
            href="/contact"
            className="hidden md:inline-flex items-center justify-center min-h-12 px-7 rounded-full bg-gray-900 text-white text-[15px] font-semibold hover:bg-gray-700 transition"
          >
            Book a consultation
          </Link>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-gray-900 hover:text-amber-700 transition"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileMenuOpen}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="fixed inset-0 bg-black/30" onClick={closeMenu} aria-hidden="true" />
          <div className="relative flex flex-col w-full max-w-xs ml-auto h-full bg-white shadow-xl">
            <div className="flex items-center justify-between px-4 h-[76px] border-b border-gray-200">
              <span className="font-serif text-2xl font-semibold text-gray-900">
                Steon<span className="text-amber-700">Interior</span>
              </span>
              <button
                onClick={closeMenu}
                className="p-2 text-gray-900 hover:text-amber-700 transition"
                aria-label="Close menu"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <nav className="flex-1 px-4 py-6 space-y-2" aria-label="Mobile">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`block py-3 text-lg font-medium ${
                    isActive(link.href)
                      ? "text-amber-700"
                      : "text-gray-900 hover:text-amber-700"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="p-4 border-t border-gray-200">
              <Link
                href="/contact"
                onClick={closeMenu}
                className="flex items-center justify-center min-h-12 rounded-full bg-gray-900 text-white font-semibold hover:bg-gray-700 transition"
              >
                Book a consultation
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;