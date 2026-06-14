"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin, Shield } from "lucide-react";

export default function Footer() {
  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-brand-dark border-t border-brand-charcoal-light pt-28 pb-12 px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          
          {/* Brand Info */}
          <div className="md:col-span-2 flex flex-col items-start">
            <Link href="/" aria-label="Ruiz Móveis — Home">
              <Image
                src="/logo.png"
                alt="Ruiz Móveis"
                width={110}
                height={44}
                className="h-9 w-auto object-contain brightness-90 hover:brightness-100 transition-all duration-300"
              />
            </Link>
            <p className="mt-6 text-xs text-brand-gray max-w-sm leading-relaxed tracking-wide">
              Estúdio conceitual de alta marcenaria e engenharia de detalhamento. Projetamos e fabricamos mobiliário de luxo sob medida que alia inovação robótica computacional 3D à tradição de acabamentos manuais impecáveis.
            </p>
            
            {/* FSC Certification Badge */}
            <div className="mt-8 flex items-center gap-3 border border-brand-charcoal-light bg-brand-charcoal/20 px-4 py-2.5">
              <Shield className="h-4 w-4 text-brand-gold flex-shrink-0" />
              <div>
                <span className="block text-[8px] font-bold tracking-[0.2em] text-white uppercase">CERTIFICAÇÃO SOCIOAMBIENTAL</span>
                <span className="block text-[9px] text-brand-gray mt-0.5">Madeira de reflorestamento certificada FSC®</span>
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-col items-start md:pl-10">
            <h4 className="text-[9px] font-bold tracking-[0.25em] text-brand-gold uppercase mb-6">
              Navegação
            </h4>
            <ul className="space-y-4">
              {[
                { label: "Home", href: "/" },
                { label: "Produtos", href: "/produtos" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-brand-gray hover:text-white transition-colors tracking-wider font-medium"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              {[
                { label: "Sobre", id: "processo" },
                { label: "Consultoria", id: "contato" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleScrollTo(link.id)}
                    className="text-xs text-brand-gray hover:text-white transition-colors focus:outline-none cursor-pointer tracking-wider font-medium"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-[9px] font-bold tracking-[0.25em] text-brand-gold uppercase mb-6">
              ATENDIMENTO VIP
            </h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-xs text-brand-gray">
                <Phone className="h-3.5 w-3.5 text-brand-gold flex-shrink-0" />
                <span>+55 (47) 99999-9999</span>
              </li>
              <li className="flex items-center gap-3 text-xs text-brand-gray">
                <Mail className="h-3.5 w-3.5 text-brand-gold flex-shrink-0" />
                <span>contato@ruizmoveis.com.br</span>
              </li>
              <li className="flex items-start gap-3 text-xs text-brand-gray">
                <MapPin className="h-3.5 w-3.5 text-brand-gold flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">Av. Brasil, 1500 - Sala 302<br />Balneário Camboriú - SC</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-brand-charcoal-light pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-start gap-1">
            <p className="text-[10px] text-brand-gray/60">
              © {new Date().getFullYear()} Ruiz Móveis Premium. Todos os direitos reservados.
            </p>
            <p className="text-[9px] text-brand-gray/40">
              RUIZ MÓVEIS LTDA · CNPJ 45.892.128/0001-92 · Balneário Camboriú — SC.
            </p>
          </div>
          
          {/* Social Icons */}
          <div className="flex gap-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="h-8 w-8 border border-brand-charcoal-light bg-brand-charcoal/20 flex items-center justify-center text-brand-gray hover:text-brand-gold hover:border-brand-gold/30 transition-all cursor-pointer"
              aria-label="Instagram"
            >
              <svg
                className="h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              className="h-8 w-8 border border-brand-charcoal-light bg-brand-charcoal/20 flex items-center justify-center text-brand-gray hover:text-brand-gold hover:border-brand-gold/30 transition-all cursor-pointer"
              aria-label="YouTube"
            >
              <svg
                className="h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" />
                <polygon points="10 15 15 12 10 9" fill="currentColor" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
