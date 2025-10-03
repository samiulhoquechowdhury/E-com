import React from "react";
import { Facebook, Instagram, Twitter } from "lucide-react";

const Topbar = () => {
  return (
    <div className="w-full bg-cyan-800 text-white">
      <div className="max-w-7xl mx-auto px-4 md:px-32 py-2">
        <div className="flex items-center justify-center md:justify-between">
          {/* left icons - hidden on mobile */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#"
              aria-label="Instagram"
              className="p-1 rounded focus:outline-none focus:ring-2 focus:ring-white/30"
            >
              <Instagram className="h-5 w-5 text-white" />
            </a>
            <a
              href="#"
              aria-label="Facebook"
              className="p-1 rounded focus:outline-none focus:ring-2 focus:ring-white/30"
            >
              <Facebook className="h-5 w-5 text-white" />
            </a>
            <a
              href="#"
              aria-label="Twitter"
              className="p-1 rounded focus:outline-none focus:ring-2 focus:ring-white/30"
            >
              <Twitter className="h-5 w-5 text-white" />
            </a>
          </div>

          {/* center text - always visible; single-line on mobile */}
          <div className="flex-1 text-center md:text-center px-2 md:px-0">
            <h1 className="text-sm md:text-base font-medium truncate whitespace-nowrap">
              We ship worldwide — First and reliable shopping!
            </h1>
          </div>

          {/* phone - hidden on mobile */}
          <div className="hidden md:block">
            <a href="tel:+919876543210" className="text-sm">
              tel: +91-9876543210
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Topbar;
