"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import LuxuryBadge from "../ui/LuxuryBadge";

const CATEGORIES = [
  { id: "all", label: "Coleção Completa" },
  { id: "kitchen", label: "Cozinhas Gourmet" },
  { id: "living", label: "Living & Estar" },
  { id: "kids", label: "Quartos & Conceitos" },
  { id: "suite", label: "Suítes & Closets" },
];

const PROJECTS = [
  {
    id: 1,
    title: "Conceito Loft Integrado",
    category: "kids",
    image: "/assets/cama-loft.jpg",
    details: "Mobiliário inteligente de transição. Cama suspensa em balanço com escrivaninha de estudos integrada, estantes organizadoras e gaveteiros embutidos.",
    specs: ["Laca Ultra-Matte Branca", "Carvalho Real Escandinavo", "Montagem Oculta InvisiX"],
    location: "Balneário Camboriú — SC",
  },
  {
    id: 2,
    title: "Dormitório Montessori Line",
    category: "kids",
    image: "/assets/cama-infantil.jpg",
    details: "Dormitório infantil conceitual. Cama rente ao chão com cantos arredondados ergonômicos e painel de parede ripado vertical inteiriço sob medida.",
    specs: ["Freijó Natural Selecionado", "MDF Naval Ultra-Resistente", "Pintura Atóxica Matte"],
    location: "Praia Brava — Itajaí",
  },
  {
    id: 3,
    title: "Cozinha Gourmet Florença",
    category: "kitchen",
    image: "/assets/kitchen.png",
    details: "Espaço gourmet contemporâneo integrado. Armários com abertura fecho-toque eletrônico, despenseiro e gavetas internas organizadoras de talheres em couro.",
    specs: ["Laca Italiana Matte", "Carvalho Real Carbono", "Ferragens Blum (Áustria)"],
    location: "Praia Brava — Itajaí",
  },
  {
    id: 4,
    title: "Living Milano & Home Theater",
    category: "living",
    image: "/assets/hero.png",
    details: "Painéis estruturais suspensos ripados integrados. Sistema de fiação invisível e nichos retroiluminados com LED quente e mármore esculpido.",
    specs: ["Nogueira Americana Natural", "Mármore Calacatta Paraná", "Iluminação LED 2700k"],
    location: "Itapema — SC",
  },
  {
    id: 5,
    title: "Closet Integrado Glass",
    category: "suite",
    image: "/assets/closet.png",
    details: "Closet walk-in com divisórias estruturadas em metalizado bronze. Portas corrediças suaves e cabideiros suspensos com sensores de proximidade LED.",
    specs: ["Alumínio Escovado Bronze", "Vidro Reflecta Temperado", "Gavetas Acolchoadas"],
    location: "Florianópolis — SC",
  },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProjects = PROJECTS.filter(
    (project) => activeCategory === "all" || project.category === activeCategory
  );

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="projetos" className="relative bg-brand-dark py-28 md:py-36 px-6 lg:px-8 border-t border-brand-charcoal-light">
      <div className="mx-auto max-w-7xl">
        
        {/* Section Header */}
        <div className="flex flex-col items-start text-left mb-20 max-w-3xl">
          <LuxuryBadge text="CURADORIA DE PROJETOS" className="mb-4" />
          <h2 className="font-serif text-3xl font-light tracking-wide text-white sm:text-5xl leading-tight">
            Mobiliário de luxo <br />
            <span className="text-bronze-gradient italic font-normal">sob medida</span> real.
          </h2>
          <p className="mt-6 text-xs md:text-sm text-brand-gray tracking-wider leading-relaxed uppercase">
            Cada residência é única. Nossas criações equilibram engenharia de detalhamento e acabamento manual primoroso em Santa Catarina.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap justify-start gap-2 mb-16 border-b border-brand-charcoal-light pb-6">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative rounded-none px-6 py-3 text-[9px] font-bold tracking-[0.25em] uppercase transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "text-brand-dark bg-brand-gold font-bold"
                    : "text-brand-gray-light border border-white/5 bg-brand-charcoal/20 hover:text-white hover:border-brand-gold/20"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Projects Grid - Architectural editorial masonry look */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-12 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                key={project.id}
                className="group relative flex flex-col overflow-hidden bg-brand-charcoal p-3 border border-brand-gold/10 hover:border-brand-gold/30 transition-all duration-500"
              >
                {/* Image Wrap with high-end frame */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-dark">
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-103"
                  />
                  {/* Location Tag */}
                  <div className="absolute top-4 left-4 bg-brand-dark/85 backdrop-blur-md px-3.5 py-1.5 text-[8px] font-bold tracking-wider text-brand-gold uppercase border border-brand-gold/10">
                    {project.location}
                  </div>
                </div>

                {/* Details Content */}
                <div className="flex flex-1 flex-col pt-6 px-2 pb-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-lg font-normal text-white tracking-wide transition-colors group-hover:text-brand-gold md:text-xl">
                      {project.title}
                    </h3>
                    <span className="text-[7px] font-bold tracking-[0.25em] text-brand-gold uppercase bg-brand-gold/5 border border-brand-gold/10 px-2 py-1">
                      ALTA MARCENARIA
                    </span>
                  </div>
                  
                  <p className="mt-4 text-xs text-brand-gray leading-relaxed flex-1">
                    {project.details}
                  </p>

                  {/* Physical Technical specifications - adds huge real credibility */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.specs.map((spec, sIdx) => (
                      <span
                        key={sIdx}
                        className="inline-flex items-center gap-1 text-[8px] tracking-[0.1em] font-medium text-brand-gray-light bg-brand-dark px-2.5 py-1.5 border border-brand-charcoal-light"
                      >
                        <span className="h-1 w-1 rounded-full bg-brand-gold/70" />
                        {spec}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-brand-charcoal-light pt-5">
                    <div className="flex items-center gap-1 text-[8px] font-bold tracking-widest text-brand-gray uppercase">
                      <ShieldCheck className="h-3.5 w-3.5 text-brand-gold" />
                      5 anos de garantia Ruiz
                    </div>
                    
                    <button
                      onClick={() => handleScrollTo("contato")}
                      className="flex items-center gap-1.5 text-[8px] font-bold tracking-[0.2em] text-white uppercase group-hover:text-brand-gold transition-colors cursor-pointer"
                    >
                      SOLICITAR ORÇAMENTO <ArrowUpRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
