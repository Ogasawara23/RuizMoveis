"use client";

import React from "react";
import { motion } from "framer-motion";
import LuxuryBadge from "../ui/LuxuryBadge";

const STEPS = [
  {
    num: "01",
    phase: "BRIEFING & CONCEITO",
    title: "Estudo de Estilo de Vida",
    desc: "Mais do que móveis, mapeamos sua rotina, fluxos de circulação e ergonomia personalizada. Definimos o partido arquitetônico e a paleta de materiais brutas.",
  },
  {
    num: "02",
    phase: "ENGENHARIA & DETALHAMENTO",
    title: "Prototipagem Computadorizada",
    desc: "Apresentamos o projeto executivo com detalhamento milimétrico de marcenaria. Cada junção, ferragem interna e iluminação LED é prototipada virtualmente.",
  },
  {
    num: "03",
    phase: "PRODUÇÃO INDUSTRIAL-ARTESANAL",
    title: "Corte Computadorizado CNC",
    desc: "Chapas importadas estruturadas em MDF Naval de alta densidade cortadas em robótica alemã e acabamento laca artesanal italiana com secagem em estufa a vácuo.",
  },
  {
    num: "04",
    phase: "ENTREGA & INSTALAÇÃO",
    title: "Montagem 'White-Glove'",
    desc: "Equipe técnica interna própria, uniformizada e altamente treinada. Instalação silenciosa, rápida, com aspiração contínua de pó e higienização hospitalar ao finalizar.",
  },
];

export default function Process() {
  return (
    <section id="processo" className="relative bg-brand-dark py-28 md:py-36 px-6 lg:px-8 border-t border-brand-charcoal-light">
      <div className="mx-auto max-w-7xl">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-24">
          <LuxuryBadge text="ENGENHARIA E CONFIANÇA" className="mb-4" />
          <h2 className="font-serif text-3xl font-light tracking-wide text-white sm:text-5xl leading-tight">
            O Padrão <span className="text-bronze-gradient italic font-normal">Ruiz</span> de Execução.
          </h2>
          <p className="mt-6 max-w-2xl text-xs md:text-sm text-brand-gray tracking-wider uppercase leading-relaxed">
            Um fluxo linear estruturado para garantir qualidade inabalável e montagem sem perturbação ou desvios de obra.
          </p>
        </div>

        {/* Timeline Horizontal Line on desktop, subtle layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4 lg:gap-8 relative">
          {STEPS.map((step, idx) => {
            return (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
                key={step.num}
                className="group relative flex flex-col pt-8 border-t border-brand-charcoal-light hover:border-brand-gold/30 transition-all duration-500"
              >
                {/* Step indicator with high-end typography */}
                <div className="font-serif text-5xl font-extralight text-brand-gold/40 tracking-tight transition-colors duration-500 group-hover:text-brand-gold">
                  {step.num}
                </div>

                {/* Step Phase Subheading */}
                <div className="text-[8px] font-bold tracking-[0.2em] text-brand-gold mt-6 uppercase">
                  {step.phase}
                </div>

                {/* Title */}
                <h3 className="font-serif text-lg font-normal text-white mt-2 mb-3 tracking-wide">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-brand-gray leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
