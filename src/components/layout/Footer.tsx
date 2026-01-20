import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Leaf } from "lucide-react";
import logo from "@/assets/logo.jpeg";

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Products", path: "/products" },
  { name: "Services", path: "/services" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },
];

const products = [
  "Organic Fertilizers",
  "Bio Pesticides",
  "Soil Conditioners",
  "Microbial Solutions",
];

export function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={logo}
                alt="Exotic Green Power"
                className="h-12 w-auto rounded-lg"
              />
              <div>
                <h3 className="font-bold text-lg text-secondary">
                  Exotic Green Power
                </h3>
                <p className="text-sm text-gray-400">Enterprises Limited</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Leading private extension services provider in Zambia, specializing in
              biological crop protection, organic fertilizers, and irrigation
              technologies.
            </p>
            <div className="flex items-center gap-2 text-secondary">
              <Leaf className="h-5 w-5" />
              <span className="text-sm font-medium">
                Plant Health, Our Priority
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg text-secondary mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-300 hover:text-secondary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-bold text-lg text-secondary mb-4">Our Products</h4>
            <ul className="space-y-2">
              {products.map((product) => (
                <li key={product}>
                  <Link
                    to="/products"
                    className="text-gray-300 hover:text-secondary transition-colors text-sm"
                  >
                    {product}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg text-secondary mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                <span className="text-gray-300 text-sm">
                  Plot 2098, Second Floor, Cairo Road, Lusaka Central Business
                  District, Zambia
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-secondary shrink-0" />
                <div className="text-gray-300 text-sm">
                  <p>+260 977 827 164</p>
                  <p>+260 967 827 164</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-secondary shrink-0" />
                <a
                  href="mailto:exoticgreenpower@gmail.com"
                  className="text-gray-300 hover:text-secondary transition-colors text-sm"
                >
                  exoticgreenpower@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Exotic Green Power Enterprises Limited.
              All rights reserved.
            </p>
            <p className="text-gray-400 text-sm text-center md:text-right">
              Designed by Joshua Muhali | Empowering 6,000+ farmers across Zambia
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
