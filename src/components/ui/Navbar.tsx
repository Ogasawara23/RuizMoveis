"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Produtos", href: "/produtos" },
  { label: "Sobre", href: "/#processo", scroll: "processo" },
  { label: "Contato", href: "/#contato", scroll: "contato" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    if (pathname !== "/") {
      // Navigate to home then scroll
      window.location.href = `/#${id}`;
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${
          isScrolled
            ? "glassmorphism py-3"
            : "border-b border-transparent bg-transparent py-5"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex items-center justify-between gap-8">

            {/* Logo */}
            <Link
              href="/"
              className="flex-shrink-0 select-none"
              aria-label="Ruiz Móveis — Home"
            >
              <Image
                src="/logo.png"
                alt="Ruiz Móveis"
                width={120}
                height={48}
                priority
                className="h-10 w-auto object-contain brightness-100 transition-opacity duration-300 hover:opacity-80"
              />
            </Link>

            {/* Desktop Navigation — centered */}
            <nav className="hidden flex-1 items-center justify-center gap-8 md:flex" aria-label="Navegação principal">
              {NAV_LINKS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href.split("#")[0]) && item.href !== "/";

                if (item.scroll) {
                  return (
                    <button
                      key={item.label}
                      onClick={() => scrollToSection(item.scroll!)}
                      className="relative font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-brand-gray-light/70 transition-all duration-300 hover:text-white cursor-pointer group"
                    >
                      {item.label}
                      <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-brand-gold transition-all duration-300 group-hover:w-full" />
                    </button>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`relative font-sans text-[11px] font-semibold tracking-[0.2em] uppercase transition-all duration-300 group ${
                      isActive
                        ? "text-brand-gold"
                        : "text-brand-gray-light/70 hover:text-white"
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute -bottom-0.5 left-0 h-px bg-brand-gold transition-all duration-300 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Right: CTA + User avatar */}
            <div className="hidden items-center gap-4 md:flex flex-shrink-0">
              <a
                href="tel:+554799999999"
                className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.15em] text-brand-gray hover:text-brand-gold transition-colors uppercase"
              >
                <Phone className="h-3 w-3" />
                (47) 99999-9999
              </a>

              <button
                onClick={() => scrollToSection("contato")}
                className="group flex items-center gap-1.5 border border-brand-gold/40 bg-transparent px-5 py-2.5 text-[9px] font-bold tracking-[0.2em] text-white uppercase transition-all duration-400 hover:bg-brand-gold hover:border-brand-gold hover:text-brand-dark cursor-pointer"
              >
                CONSULTORIA GRATUITA
              </button>

              {/* User avatar placeholder */}
              <div
                className="h-8 w-8 rounded-full border border-brand-gold/30 bg-brand-charcoal flex items-center justify-center text-[10px] font-bold text-brand-gold cursor-pointer hover:border-brand-gold transition-colors"
                aria-label="Perfil do usuário"
                title="Meu Perfil"
              >
                RM
              </div>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex h-9 w-9 items-center justify-center text-white hover:text-brand-gold md:hidden focus:outline-none transition-colors"
              aria-label="Abrir menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-[64px] z-40 flex flex-col bg-brand-dark/97 backdrop-blur-xl border-b border-brand-charcoal-light shadow-2xl md:hidden"
          >
            <nav className="flex flex-col px-6 py-8 gap-1" aria-label="Menu mobile">
              {NAV_LINKS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href.split("#")[0]) && item.href !== "/";

                if (item.scroll) {
                  return (
                    <button
                      key={item.label}
                      onClick={() => scrollToSection(item.scroll!)}
                      className="flex items-center gap-3 py-3.5 border-b border-brand-charcoal-light/50 text-[11px] font-bold tracking-[0.2em] text-brand-gray-light uppercase hover:text-white transition-colors text-left cursor-pointer last:border-0"
                    >
                      {item.label}
                    </button>
                  );
                }
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`flex items-center gap-3 py-3.5 border-b border-brand-charcoal-light/50 text-[11px] font-bold tracking-[0.2em] uppercase transition-colors last:border-0 ${
                      isActive ? "text-brand-gold" : "text-brand-gray-light hover:text-white"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="ml-auto h-1 w-1 rounded-full bg-brand-gold" />
                    )}
                  </Link>
                );
              })}
              <div className="mt-6 pt-4">
                <button
                  onClick={() => scrollToSection("contato")}
                  className="w-full bg-brand-gold text-brand-dark py-3.5 text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-white transition-colors cursor-pointer"
                >
                  AGENDAR CONSULTORIA
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
