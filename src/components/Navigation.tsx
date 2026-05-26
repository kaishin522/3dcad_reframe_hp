"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "サービス", href: "#services" },
    { name: "強み", href: "#strengths" },
    { name: "プロフィール", href: "#profile" },
    { name: "よくある質問", href: "#faq" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white shadow-xl py-3 border-b border-slate-100"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-[1800px] mx-auto px-4 md:px-10 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative h-12 w-12 md:h-16 md:w-16 overflow-hidden flex-shrink-0 transition-transform group-hover:scale-105">
              <Image
                src="/reframe-logo-v3.png"
                alt="RE:FRAME Logo Mark"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="relative h-6 w-40 md:h-12 md:w-80 overflow-hidden flex-shrink-0">
              <Image
                src="/reframe-text-logo-v4.png"
                alt="RE:FRAME Text Logo"
                fill
                className="object-contain object-left"
                priority
              />
            </div>
          </a>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-base md:text-lg font-bold transition-all hover:scale-105 ${
                isScrolled ? "text-primary hover:text-secondary" : "text-black hover:text-primary"
              }`}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            className={`px-8 py-3 rounded-full text-base md:text-lg font-black transition-all transform hover:scale-105 shadow-xl ${
              isScrolled 
                ? "bg-primary text-white hover:bg-secondary" 
                : "bg-white text-primary hover:bg-slate-100"
            }`}
          >
            お問い合わせ
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className={isScrolled ? "text-secondary" : "text-black"} />
          ) : (
            <Menu className={isScrolled ? "text-secondary" : "text-black"} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className={`md:hidden overflow-hidden ${
              isScrolled ? "bg-white" : "bg-secondary"
            }`}
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`font-bold text-lg transition-colors ${
                    isScrolled ? "text-primary hover:text-secondary" : "text-white hover:text-primary"
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-center py-3 rounded-xl font-bold transition-colors ${
                  isScrolled ? "bg-secondary text-white" : "bg-primary text-white"
                }`}
              >
                お問い合わせ
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
