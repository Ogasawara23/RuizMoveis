"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ArrowRight, ArrowLeft, Send, Sparkles, Sofa, ChefHat, BedDouble, Briefcase, Bath, HelpCircle } from "lucide-react";

interface FormData {
  rooms: string[];
  style: string;
  name: string;
  whatsapp: string;
  city: string;
  message: string;
}

const ROOM_OPTIONS = [
  { id: "cozinha", label: "Cozinha Gourmet", icon: ChefHat },
  { id: "living", label: "Living & Estar", icon: Sofa },
  { id: "suite", label: "Dormitório Infantil", icon: BedDouble },
  { id: "office", label: "Home Office / Biblioteca", icon: Briefcase },
  { id: "banho", label: "Banho Spa de Luxo", icon: Bath },
  { id: "outros", label: "Outros Ambientes", icon: HelpCircle },
];

const STYLE_OPTIONS = [
  {
    id: "minimalist",
    label: "Minimalista Arquitetônico",
    desc: "Linhas puras, sobriedade estrutural, integração total de painéis e tons de linho.",
  },
  {
    id: "classic",
    label: "Clássico Contemporâneo",
    desc: "Molduras finas (boiseries), simetria clássica e toques de mármores nobres.",
  },
  {
    id: "rustic",
    label: "Rústico Orgânico / Escandinavo",
    desc: "Madeiras nobres naturais expostas em espessuras robustas com design limpo e cru.",
  },
];

export default function LeadForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    rooms: [],
    style: "",
    name: "",
    whatsapp: "",
    city: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const toggleRoom = (roomId: string) => {
    setFormData((prev) => {
      const exists = prev.rooms.includes(roomId);
      if (exists) {
        return { ...prev, rooms: prev.rooms.filter((r) => r !== roomId) };
      } else {
        return { ...prev, rooms: [...prev.rooms, roomId] };
      }
    });
  };

  const selectStyle = (styleId: string) => {
    setFormData((prev) => ({ ...prev, style: styleId }));
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const nextStep = () => {
    if (step === 1 && formData.rooms.length === 0) return;
    if (step === 2 && !formData.style) return;
    setStep((prev) => prev + 1);
  };

  const prevStep = () => {
    setStep((prev) => prev - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.whatsapp || !formData.city) return;

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const progressPercent = ((step - 1) / 2) * 100;

  return (
    <div className="w-full max-w-xl bg-brand-charcoal p-6 md:p-10 border border-brand-gold/15 relative overflow-hidden">
      {/* Structural hairline accent line */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-brand-gold" />

      {!isSuccess ? (
        <>
          {/* Header */}
          <div className="mb-10">
            <span className="text-[8px] font-bold tracking-[0.25em] text-brand-gold uppercase">
              STUDIO RUIZ · CONSULTA VIP
            </span>
            <h3 className="font-serif text-2xl font-light text-white mt-2 tracking-wide">
              Estudo de Partido Arquitetônico
            </h3>
            {/* Progress line */}
            <div className="mt-6 h-[1px] w-full bg-brand-charcoal-light rounded-none overflow-hidden">
              <div
                className="h-full bg-brand-gold transition-all duration-700 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <AnimatePresence mode="wait">
              {/* STEP 1: SELECT ENVIRONMENTS */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="text-[9px] font-bold text-brand-gray tracking-[0.15em] mb-6 uppercase">
                    SELECIONE OS AMBIENTES DO SEU PROJETO:
                  </p>
                  <div className="grid grid-cols-2 gap-3 mb-8">
                    {ROOM_OPTIONS.map((room) => {
                      const Icon = room.icon;
                      const isSelected = formData.rooms.includes(room.id);
                      return (
                        <button
                          type="button"
                          key={room.id}
                          onClick={() => toggleRoom(room.id)}
                          className={`flex flex-col items-start p-4 rounded-none border text-left transition-all duration-300 cursor-pointer ${
                            isSelected
                              ? "border-brand-gold bg-brand-gold/5 text-white"
                              : "border-brand-charcoal-light bg-brand-dark/30 text-brand-gray hover:border-brand-gold/25 hover:text-white"
                          }`}
                        >
                          <Icon className={`h-4 w-4 mb-3 ${isSelected ? "text-brand-gold" : "text-brand-gray"}`} />
                          <span className="text-xs font-semibold tracking-wider uppercase">{room.label}</span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={nextStep}
                      disabled={formData.rooms.length === 0}
                      className="flex items-center gap-2 bg-brand-gold text-brand-dark px-7 py-3.5 text-[9px] font-bold tracking-[0.2em] uppercase transition-all duration-350 hover:bg-white hover:text-brand-dark disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                    >
                      AVANÇAR <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 2: SELECT DESIGN STYLE */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="text-[9px] font-bold text-brand-gray tracking-[0.15em] mb-6 uppercase">
                    SELECIONE O ALINHAMENTO DE DESIGN:
                  </p>
                  <div className="flex flex-col gap-3 mb-8">
                    {STYLE_OPTIONS.map((style) => {
                      const isSelected = formData.style === style.id;
                      return (
                        <button
                          type="button"
                          key={style.id}
                          onClick={() => selectStyle(style.id)}
                          className={`flex flex-col items-start p-4 rounded-none border text-left transition-all duration-300 cursor-pointer ${
                            isSelected
                              ? "border-brand-gold bg-brand-gold/5 text-white"
                              : "border-brand-charcoal-light bg-brand-dark/30 text-brand-gray hover:border-brand-gold/25 hover:text-white"
                          }`}
                        >
                          <div className="flex items-center justify-between w-full">
                            <span className="text-xs font-bold tracking-wider uppercase">{style.label}</span>
                            {isSelected && <Check className="h-3.5 w-3.5 text-brand-gold" />}
                          </div>
                          <span className="text-[11px] text-brand-gray mt-2 leading-relaxed">{style.desc}</span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex justify-between">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="flex items-center gap-2 border border-white/10 text-white px-6 py-3.5 text-[9px] font-bold tracking-[0.2em] uppercase transition-all duration-350 hover:border-brand-gold hover:bg-white/5 cursor-pointer"
                    >
                      <ArrowLeft className="h-3 w-3" /> VOLTAR
                    </button>
                    <button
                      type="button"
                      onClick={nextStep}
                      disabled={!formData.style}
                      className="flex items-center gap-2 bg-brand-gold text-brand-dark px-7 py-3.5 text-[9px] font-bold tracking-[0.2em] uppercase transition-all duration-350 hover:bg-white hover:text-brand-dark disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                    >
                      AVANÇAR <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 3: CONTACT INFORMATION */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="text-[9px] font-bold text-brand-gray tracking-[0.15em] mb-8 uppercase">
                    PREENCHA OS SEUS DADOS EXCLUSIVOS:
                  </p>
                  <div className="flex flex-col gap-6 mb-10">
                    <div className="relative">
                      <label htmlFor="name" className="block text-[8px] font-bold text-brand-gold uppercase tracking-[0.2em] mb-1.5">
                        Nome Completo
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Ex: Dr. Roberto Alencar"
                        className="w-full text-white placeholder-brand-gray/40 text-xs py-2 minimalist-input"
                      />
                    </div>

                    <div className="relative">
                      <label htmlFor="whatsapp" className="block text-[8px] font-bold text-brand-gold uppercase tracking-[0.2em] mb-1.5">
                        WhatsApp Pessoal / Corporativo
                      </label>
                      <input
                        type="tel"
                        name="whatsapp"
                        id="whatsapp"
                        required
                        value={formData.whatsapp}
                        onChange={handleInputChange}
                        placeholder="Ex: (47) 99999-9999"
                        className="w-full text-white placeholder-brand-gray/40 text-xs py-2 minimalist-input"
                      />
                    </div>

                    <div className="relative">
                      <label htmlFor="city" className="block text-[8px] font-bold text-brand-gold uppercase tracking-[0.2em] mb-1.5">
                        Cidade / SC
                      </label>
                      <input
                        type="text"
                        name="city"
                        id="city"
                        required
                        value={formData.city}
                        onChange={handleInputChange}
                        placeholder="Ex: Balneário Camboriú"
                        className="w-full text-white placeholder-brand-gray/40 text-xs py-2 minimalist-input"
                      />
                    </div>

                    <div className="relative">
                      <label htmlFor="message" className="block text-[8px] font-bold text-brand-gold uppercase tracking-[0.2em] mb-1.5">
                        Observações Especiais
                      </label>
                      <textarea
                        name="message"
                        id="message"
                        rows={2}
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Ex: Cobertura frente mar em fase final de alvenaria..."
                        className="w-full text-white placeholder-brand-gray/40 text-xs py-2 minimalist-input resize-none"
                      />
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="flex items-center gap-2 border border-white/10 text-white px-6 py-3.5 text-[9px] font-bold tracking-[0.2em] uppercase transition-all duration-350 hover:border-brand-gold hover:bg-white/5 cursor-pointer"
                    >
                      <ArrowLeft className="h-3 w-3" /> VOLTAR
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting || !formData.name || !formData.whatsapp || !formData.city}
                      className="flex items-center gap-2 bg-brand-gold text-brand-dark px-7 py-3.5 text-[9px] font-bold tracking-[0.2em] uppercase transition-all duration-350 hover:bg-white hover:text-brand-dark disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                    >
                      {isSubmitting ? (
                        "PROCESSANDO..."
                      ) : (
                        <>
                          ENVIAR CONSULTA <Send className="h-3 w-3" />
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </>
      ) : (
        /* SUCCESS STATE */
        <motion.div
          key="success"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center py-10"
        >
          <div className="h-14 w-14 bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center mb-8">
            <Sparkles className="h-6 w-6 text-brand-gold animate-pulse" />
          </div>
          <span className="text-[8px] font-bold tracking-[0.25em] text-brand-gold uppercase">
            REGISTRO DE PRIORIDADE EXCLUSIVO
          </span>
          <h3 className="font-serif text-2xl font-light text-white mt-3 tracking-wide">
            Estudo Agendado
          </h3>
          <p className="text-xs text-brand-gray mt-6 max-w-sm leading-relaxed">
            Agradecemos a sua solicitação, <strong className="text-white font-medium">{formData.name}</strong>.
          </p>
          <p className="text-xs text-brand-gray/80 mt-2 max-w-sm leading-relaxed">
            Nossa equipe de engenharia e arquitetura em <span className="text-white">{formData.city}</span> iniciará a triagem dos fluxos de marcenaria para os cômodos selecionados.
          </p>
          
          <div className="mt-8 border border-brand-gold/20 bg-brand-gold/5 px-6 py-3.5">
            <p className="text-[9px] text-brand-gold tracking-widest font-bold uppercase">
              ENTRAREMOS EM CONTATO VIA WHATSAPP NAS PRÓXIMAS 2 HORAS.
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
}
