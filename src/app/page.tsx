"use client";

import React from "react";
import Navbar from "@/components/ui/Navbar";
import Hero from "@/components/sections/Hero";
import Portfolio from "@/components/sections/Portfolio";
import Process from "@/components/sections/Process";
import LeadForm from "@/components/ui/LeadForm";
import Footer from "@/components/sections/Footer";
import LuxuryBadge from "@/components/ui/LuxuryBadge";
import { Clock, CheckCircle, ShieldCheck } from "lucide-react";

export default function Home() {
  return (
    <>
      {/* Premium Header */}
      <Navbar />

      {/* Main Page Layout */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero />

        {/* Portfolio Grid */}
        <Portfolio />

        {/* Process Steps */}
        <Process />

        {/* Interactive Consultation / Contact Section */}
        <section
          id="contato"
          className="relative bg-brand-dark py-28 md:py-36 px-6 lg:px-8 border-t border-brand-charcoal-light"
        >
          {/* Subtle warm glow background element */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-gold/3 rounded-full filter blur-[150px] pointer-events-none" />

          <div className="mx-auto max-w-7xl relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              
              {/* Left Column: Copy & Trust Builders */}
              <div className="lg:col-span-6">
                <LuxuryBadge text="AGENDE SEU ATENDIMENTO VIP" className="mb-4" />
                <h2 className="font-serif text-3xl font-light tracking-wide text-white sm:text-5xl leading-[1.15] text-serif-display mt-4">
                  Sua visão. <br />
                  Nossa <span className="text-bronze-gradient italic font-normal">engenharia</span> de detalhe.
                </h2>
                <p className="mt-6 text-xs md:text-sm text-brand-gray tracking-wider leading-relaxed uppercase max-w-md">
                  Preencha nosso questionário interativo ao lado. Um arquiteto especializado Ruiz Móveis fará uma triagem ergonômica prévia antes de agendar seu atendimento exclusivo.
                </p>

                {/* Core USP Badges - Architectural and clean, no cheap neon styling */}
                <div className="mt-14 space-y-8 max-w-md">
                  <div className="flex items-start gap-4">
                    <div className="h-8 w-8 rounded-none border border-brand-gold/20 bg-brand-gold/5 flex items-center justify-center text-brand-gold flex-shrink-0 mt-0.5">
                      <Clock className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="font-serif text-base font-normal tracking-wide text-white">Retorno Imediato em até 2 Horas</h4>
                      <p className="text-xs text-brand-gray mt-1 leading-relaxed">
                        Seu tempo é valioso. Nossos analistas seniores efetuam o primeiro contato diretamente via WhatsApp de forma ágil e objetiva.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-8 w-8 rounded-none border border-brand-gold/20 bg-brand-gold/5 flex items-center justify-center text-brand-gold flex-shrink-0 mt-0.5">
                      <CheckCircle className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="font-serif text-base font-normal tracking-wide text-white">Estudo de Fluxos 3D Prévio</h4>
                      <p className="text-xs text-brand-gray mt-1 leading-relaxed">
                        Desenvolvemos a primeira modulação espacial sem compromisso para você validar nossa inteligência de esquadro e distribuição de armários.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-8 w-8 rounded-none border border-brand-gold/20 bg-brand-gold/5 flex items-center justify-center text-brand-gold flex-shrink-0 mt-0.5">
                      <ShieldCheck className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="font-serif text-base font-normal tracking-wide text-white">Garantia Ruiz de 5 Anos em Contrato</h4>
                      <p className="text-xs text-brand-gray mt-1 leading-relaxed">
                        Segurança integral e assistência técnica direta vitalícia em corrediças telescópicas, ferragens Blum e chapas estruturais navais.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Dynamic Intake Form */}
              <div className="lg:col-span-6 flex justify-center lg:justify-end">
                <LeadForm />
              </div>
              
            </div>
          </div>
        </section>
      </main>

      {/* Elegant Footer */}
      <Footer />
    </>
  );
}
