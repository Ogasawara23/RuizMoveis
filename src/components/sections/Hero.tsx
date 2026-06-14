"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, Compass } from "lucide-react";
import Link from "next/link";
import LuxuryBadge from "../ui/LuxuryBadge";

export default function Hero() {
  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-brand-dark px-6 pt-32 pb-20 md:px-12 lg:px-16"
    >
      {/* Structural layout lines typical of elite architectural blueprints */}
      <div className="absolute inset-0 z-0 flex justify-between pointer-events-none opacity-20 max-w-7xl mx-auto px-8">
        <div className="w-[1px] h-full bg-brand-gold/10" />
        <div className="w-[1px] h-full bg-brand-gold/10 hidden md:block" />
        <div className="w-[1px] h-full bg-brand-gold/10 hidden lg:block" />
        <div className="w-[1px] h-full bg-brand-gold/10" />
      </div>

      {/* Decorative organic background mist */}
      <div className="absolute top-[20%] left-[10%] w-[30vw] h-[30vw] bg-brand-gold/3 rounded-full filter blur-[150px] pointer-events-none" />

      {/* Main Container */}
      <div className="relative z-10 mx-auto max-w-7xl w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Left-aligned, high-fashion editorial copywriting */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <LuxuryBadge text="ALTA MARCENARIA & ENGENHARIA DE DETALHE" className="mb-8" />
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-4xl font-light tracking-wide text-white sm:text-6xl lg:text-7xl leading-[1.1] text-serif-display"
            >
              Espaços que <br />
              <span className="text-bronze-gradient italic font-normal">transcendem</span> a matéria.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 max-w-xl font-sans text-xs md:text-sm leading-relaxed text-brand-gray tracking-widest uppercase font-medium"
            >
              Design internacional com fabricação sob medida de altíssimo padrão em Santa Catarina. Do desenho técnico 3D milimétrico à montagem perfeita.
            </motion.p>

            {/* Premium Interactive Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <button
                onClick={() => handleScrollTo("contato")}
                className="group flex items-center justify-center gap-3 rounded-none bg-brand-gold px-8 py-4 text-[9px] font-bold tracking-[0.25em] text-brand-dark uppercase transition-all duration-500 hover:bg-white hover:shadow-xl cursor-pointer"
              >
                <span>AGENDAR VISITA</span>
                <Compass className="h-3.5 w-3.5 transition-transform duration-500 group-hover:rotate-45" />
              </button>
              
              <Link
                href="/produtos"
                className="rounded-none border border-white/10 bg-transparent px-8 py-4 text-[9px] font-bold tracking-[0.25em] text-white uppercase transition-all duration-500 hover:border-brand-gold hover:bg-white/5"
              >
                VER COLEÇÃO
              </Link>
            </motion.div>

            {/* Quick architectural specifications/credibility notes */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ duration: 1.5, delay: 0.6 }}
              className="mt-16 grid grid-cols-2 gap-8 border-t border-brand-charcoal-light pt-8 w-full max-w-md"
            >
              <div>
                <span className="block text-[8px] font-bold tracking-[0.25em] text-brand-gold uppercase">01 / ENGENHARIA 3D</span>
                <span className="block text-[10px] text-brand-gray-light mt-1 font-medium">Ajustes computadorizados milimétricos</span>
              </div>
              <div>
                <span className="block text-[8px] font-bold tracking-[0.25em] text-brand-gold uppercase">02 / EXCLUSIVIDADE</span>
                <span className="block text-[10px] text-brand-gray-light mt-1 font-medium">Único ateliê com acabamento artesanal contínuo</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Architectural Visual Frame (Asymmetric Frame) */}
          <div className="lg:col-span-5 relative w-full flex justify-center">
            <motion.div
              initial={{ scale: 1.02, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full aspect-[4/5] max-w-sm sm:max-w-md overflow-hidden bg-brand-charcoal p-2 border border-brand-gold/15"
            >
              {/* Internal Image Frame */}
              <div className="relative w-full h-full overflow-hidden">
                <div
                  style={{ backgroundImage: "url('/assets/hero.png')" }}
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[4000ms] hover:scale-105"
                />
                
                {/* Vignette filter and overlay for architectural mood */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-transparent to-brand-dark/20" />
              </div>

              {/* Technical Caption Box - crucial for removing "AI template" look and adding real studio credibility */}
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-brand-dark/80 backdrop-blur-md border border-brand-charcoal-light flex items-center justify-between">
                <div>
                  <span className="block text-[8px] font-bold tracking-[0.2em] text-brand-gold uppercase">PROJETO CONCEITO</span>
                  <span className="block text-[11px] font-serif text-white mt-0.5 tracking-wide">Living Milano - Itapema</span>
                </div>
                <span className="text-[9px] text-brand-gray font-mono">SC.108/3D</span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Understated scroll indicator */}
      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2">
        <motion.button
          onClick={() => handleScrollTo("projetos")}
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="flex flex-col items-center gap-1.5 text-brand-gray/50 hover:text-brand-gold transition-colors focus:outline-none cursor-pointer"
        >
          <span className="text-[8px] tracking-[0.35em] uppercase">RODE PARA NAVEGAR</span>
          <ArrowDown className="h-3 w-3 text-brand-gold/60" />
        </motion.button>
      </div>
    </section>
  );
}
