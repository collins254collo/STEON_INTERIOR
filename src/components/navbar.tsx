"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sofa, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/services", label: "Design Services" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href;

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center hover:opacity-80 transition">
            <Sofa className="h-6 w-6 sm:h-8 sm:w-8 text-amber-600" />
            <span className="ml-2 text-lg sm:text-2xl font-bold text-gray-900">
              <span className="hidden sm:inline">SteonInterior</span>
              <span className="sm:hidden">Steon</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex md:items-center md:space-x-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`transition ${
                  isActive(link.href)
                    ? "text-amber-600 font-medium"
                    : "text-gray-500 hover:text-amber-600"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700 hover:text-amber-600 transition p-1"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="fixed inset-0 bg-black bg-opacity-25"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative flex flex-col w-full max-w-xs ml-auto h-full bg-white shadow-xl">
            <div className="flex items-center justify-between px-4 py-6 bg-amber-600">
              <div className="flex items-center">
                <Sofa className="h-8 w-8 text-white" />
                <span className="ml-2 text-xl font-bold text-white">SteonInterior</span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="text-white hover:text-gray-200"
                aria-label="Close menu"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <nav className="flex-1 px-4 py-6 space-y-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block py-2 ${
                    isActive(link.href)
                      ? "text-amber-600 font-medium"
                      : "text-gray-700 hover:text-amber-600"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;