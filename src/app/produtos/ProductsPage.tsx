"use client";

import React, { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ShieldCheck, SlidersHorizontal, X } from "lucide-react";
import Link from "next/link";
import SearchBar from "@/components/ui/SearchBar";
import SkeletonCard from "@/components/ui/SkeletonCard";

type Category = "all" | "kitchen" | "living" | "suite" | "kids" | "office";
type SortOrder = "recent" | "popular" | "price-asc" | "price-desc";

interface Product {
  id: number;
  title: string;
  description: string;
  category: Category;
  image: string;
  price: string;
  priceNum: number;
  location: string;
  specs: string[];
  badge?: string;
  soldCount: number;
}

const CATEGORIES: { id: Category; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "kitchen", label: "Cozinhas" },
  { id: "living", label: "Living & Estar" },
  { id: "suite", label: "Suítes & Closets" },
  { id: "kids", label: "Quartos" },
  { id: "office", label: "Home Office" },
];

const PRICE_RANGES = [
  { label: "Todos os preços", min: 0, max: Infinity },
  { label: "Até R$ 20k", min: 0, max: 20000 },
  { label: "R$ 20k – R$ 50k", min: 20000, max: 50000 },
  { label: "R$ 50k – R$ 100k", min: 50000, max: 100000 },
  { label: "Acima de R$ 100k", min: 100000, max: Infinity },
];

const PRODUCTS: Product[] = [
  {
    id: 1, title: "Cozinha Gourmet Florença",
    description: "Espaço gourmet contemporâneo com armários de abertura toque e gavetas organizadoras em couro artesanal.",
    category: "kitchen", image: "/assets/kitchen.png", price: "R$ 68.000", priceNum: 68000,
    location: "Praia Brava — Itajaí", specs: ["Laca Italiana Matte", "Ferragens Blum (Áustria)"], badge: "Mais Vendido", soldCount: 47,
  },
  {
    id: 2, title: "Living Milano & Home Theater",
    description: "Painéis ripados suspensos com fiação invisível, nichos retroiluminados LED e mármore Calacatta esculpido.",
    category: "living", image: "/assets/hero.png", price: "R$ 85.000", priceNum: 85000,
    location: "Itapema — SC", specs: ["Nogueira Americana", "Mármore Calacatta"], soldCount: 31,
  },
  {
    id: 3, title: "Closet Integrado Glass",
    description: "Walk-in com divisórias em metalizado bronze, portas corrediças suaves e cabideiros com sensores LED.",
    category: "suite", image: "/assets/closet.png", price: "R$ 42.500", priceNum: 42500,
    location: "Florianópolis — SC", specs: ["Alumínio Escovado Bronze", "Vidro Reflecta"], soldCount: 28,
  },
  {
    id: 4, title: "Conceito Loft Integrado",
    description: "Cama suspensa em balanço com escrivaninha integrada, estantes organizadoras e gaveteiros embutidos.",
    category: "kids", image: "/assets/cama-loft.jpg", price: "R$ 28.000", priceNum: 28000,
    location: "Balneário Camboriú — SC", specs: ["Laca Ultra-Matte", "Carvalho Escandinavo"], badge: "Novo", soldCount: 15,
  },
  {
    id: 5, title: "Dormitório Montessori Line",
    description: "Cama rente ao chão com cantos ergonômicos e painel ripado vertical inteiriço sob medida.",
    category: "kids", image: "/assets/cama-infantil.jpg", price: "R$ 19.800", priceNum: 19800,
    location: "Praia Brava — Itajaí", specs: ["Freijó Natural", "MDF Naval"], soldCount: 22,
  },
  {
    id: 6, title: "Suíte Master Premium",
    description: "Dormitório com painel ripado, criados-mudos suspensos e iluminação cênica integrada ao teto.",
    category: "suite", image: "/assets/bedroom.png", price: "R$ 55.000", priceNum: 55000,
    location: "Itapema — SC", specs: ["Amadeirado Natural", "LED 2700K"], soldCount: 19,
  },
];

function ProductCard({ product, index }: { product: Product; index: number }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col bg-brand-charcoal border border-brand-gold/8 hover:border-brand-gold/25 transition-all duration-500 overflow-hidden hover:shadow-[0_8px_40px_-12px_rgba(0,0,0,0.6)]"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-dark">
        <img src={product.image} alt={product.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute top-3 left-3 bg-brand-dark/85 backdrop-blur-sm px-3 py-1 text-[8px] font-bold tracking-wider text-brand-gold uppercase border border-brand-gold/10">
          {product.location}
        </div>
        {product.badge && (
          <div className="absolute top-3 right-3 bg-brand-gold px-2.5 py-1 text-[8px] font-bold tracking-wider text-brand-dark uppercase">
            {product.badge}
          </div>
        )}
        {/* Hover CTA */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 p-3">
          <Link href="/#contato"
            className="flex items-center justify-center gap-2 w-full bg-brand-gold/95 backdrop-blur-sm py-2.5 text-[9px] font-bold tracking-[0.2em] text-brand-dark uppercase hover:bg-white transition-colors">
            SOLICITAR ORÇAMENTO <ArrowUpRight className="h-3 w-3" />
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <h3 className="font-serif text-base font-normal text-white tracking-wide leading-snug group-hover:text-brand-gold transition-colors duration-300 mb-2">
          {product.title}
        </h3>
        <p className="text-xs text-brand-gray leading-relaxed flex-1">{product.description}</p>

        <div className="flex flex-wrap gap-1.5 mt-3">
          {product.specs.map((spec, i) => (
            <span key={i} className="inline-flex items-center gap-1 text-[8px] tracking-wide text-brand-gray-light bg-brand-dark px-2 py-1 border border-brand-charcoal-light">
              <span className="h-1 w-1 rounded-full bg-brand-gold/70 flex-shrink-0" />{spec}
            </span>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-brand-charcoal-light flex items-center justify-between">
          <div>
            <span className="block text-[8px] text-brand-gray tracking-wider uppercase mb-0.5">A partir de</span>
            <span className="text-lg font-serif font-light text-brand-gold tracking-wide">{product.price}</span>
          </div>
          <div className="flex items-center gap-1 text-[8px] text-brand-gray">
            <ShieldCheck className="h-3 w-3 text-brand-gold flex-shrink-0" />5 anos
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function ProductsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category>("all");
  const [priceRangeIdx, setPriceRangeIdx] = useState(0);
  const [sort, setSort] = useState<SortOrder>("recent");
  const [isLoading, setIsLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  const handleSearch = useCallback((q: string) => setQuery(q), []);
  const priceRange = PRICE_RANGES[priceRangeIdx];

  const filtered = PRODUCTS.filter((p) => {
    const matchCat = category === "all" || p.category === category;
    const matchPrice = p.priceNum >= priceRange.min && p.priceNum <= priceRange.max;
    const matchQuery = !query ||
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchPrice && matchQuery;
  }).sort((a, b) => {
    if (sort === "popular") return b.soldCount - a.soldCount;
    if (sort === "price-asc") return a.priceNum - b.priceNum;
    if (sort === "price-desc") return b.priceNum - a.priceNum;
    return b.id - a.id;
  });

  const activeFilterCount = (category !== "all" ? 1 : 0) + (priceRangeIdx !== 0 ? 1 : 0);

  return (
    <main className="min-h-screen bg-brand-dark pt-24 pb-24 px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Page Header */}
        <div className="mb-10 border-b border-brand-charcoal-light pb-10">
          <span className="text-[9px] font-bold tracking-[0.3em] text-brand-gold uppercase">RUIZ MÓVEIS · CATÁLOGO</span>
          <h1 className="font-serif text-3xl sm:text-4xl font-light text-white tracking-wide mt-3 leading-tight">
            Produtos <span className="text-bronze-gradient italic font-normal">sob medida</span>
          </h1>
          <p className="mt-3 text-xs text-brand-gray tracking-wider max-w-xl leading-relaxed">
            Explore nossa curadoria de projetos e encontre o mobiliário ideal para transformar seu espaço com sofisticação e precisão milimétrica.
          </p>
        </div>

        {/* Search + Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <SearchBar onSearch={handleSearch} placeholder="Buscar por ambiente, material, estilo..." />
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-5 py-3.5 border text-[10px] font-bold tracking-[0.2em] uppercase transition-all duration-300 sm:w-auto w-full justify-center cursor-pointer ${
              showFilters ? "border-brand-gold bg-brand-gold/10 text-brand-gold" : "border-brand-charcoal-light bg-brand-charcoal text-brand-gray hover:border-brand-gold/40 hover:text-white"
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            FILTROS
            {activeFilterCount > 0 && (
              <span className="ml-1 h-4 w-4 rounded-full bg-brand-gold text-brand-dark text-[8px] flex items-center justify-center font-black">{activeFilterCount}</span>
            )}
          </button>
        </div>

        {/* Expandable Filters Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden mb-4"
            >
              <div className="bg-brand-charcoal border border-brand-charcoal-light p-5 grid grid-cols-1 sm:grid-cols-3 gap-6">
                {/* Category */}
                <div>
                  <p className="text-[8px] font-bold tracking-[0.25em] text-brand-gold uppercase mb-3">Categoria</p>
                  <div className="flex flex-wrap gap-2">
                    {CATEGORIES.map((cat) => (
                      <button key={cat.id} onClick={() => setCategory(cat.id)}
                        className={`px-3 py-1.5 text-[9px] font-semibold tracking-wider uppercase transition-all duration-200 border cursor-pointer ${
                          category === cat.id ? "bg-brand-gold border-brand-gold text-brand-dark" : "border-brand-charcoal-light text-brand-gray hover:border-brand-gold/30 hover:text-white"
                        }`}>
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price */}
                <div>
                  <p className="text-[8px] font-bold tracking-[0.25em] text-brand-gold uppercase mb-3">Faixa de Preço</p>
                  <div className="flex flex-col gap-2">
                    {PRICE_RANGES.map((range, i) => (
                      <button key={i} onClick={() => setPriceRangeIdx(i)}
                        className={`text-left text-[10px] tracking-wide transition-colors flex items-center gap-2 cursor-pointer ${priceRangeIdx === i ? "text-brand-gold font-bold" : "text-brand-gray hover:text-white"}`}>
                        <span className={`h-1.5 w-1.5 rounded-full flex-shrink-0 ${priceRangeIdx === i ? "bg-brand-gold" : "bg-brand-charcoal-light"}`} />
                        {range.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sort */}
                <div>
                  <p className="text-[8px] font-bold tracking-[0.25em] text-brand-gold uppercase mb-3">Ordenar por</p>
                  <div className="flex flex-col gap-2">
                    {([
                      { id: "recent" as SortOrder, label: "Mais Recentes" },
                      { id: "popular" as SortOrder, label: "Mais Vendidos" },
                      { id: "price-asc" as SortOrder, label: "Menor Preço" },
                      { id: "price-desc" as SortOrder, label: "Maior Preço" },
                    ]).map((s) => (
                      <button key={s.id} onClick={() => setSort(s.id)}
                        className={`text-left text-[10px] tracking-wide transition-colors flex items-center gap-2 cursor-pointer ${sort === s.id ? "text-brand-gold font-bold" : "text-brand-gray hover:text-white"}`}>
                        <span className={`h-1.5 w-1.5 rounded-full flex-shrink-0 ${sort === s.id ? "bg-brand-gold" : "bg-brand-charcoal-light"}`} />
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Active Pills */}
        {(category !== "all" || priceRangeIdx !== 0 || query) && (
          <div className="flex flex-wrap items-center gap-2 mb-5">
            <span className="text-[9px] text-brand-gray tracking-wider uppercase">Filtros ativos:</span>
            {category !== "all" && (
              <button onClick={() => setCategory("all")}
                className="flex items-center gap-1.5 px-3 py-1 bg-brand-gold/10 border border-brand-gold/20 text-brand-gold text-[9px] tracking-wider hover:bg-brand-gold/20 transition-colors cursor-pointer">
                {CATEGORIES.find((c) => c.id === category)?.label}<X className="h-3 w-3" />
              </button>
            )}
            {priceRangeIdx !== 0 && (
              <button onClick={() => setPriceRangeIdx(0)}
                className="flex items-center gap-1.5 px-3 py-1 bg-brand-gold/10 border border-brand-gold/20 text-brand-gold text-[9px] tracking-wider hover:bg-brand-gold/20 transition-colors cursor-pointer">
                {PRICE_RANGES[priceRangeIdx].label}<X className="h-3 w-3" />
              </button>
            )}
            {query && (
              <button onClick={() => setQuery("")}
                className="flex items-center gap-1.5 px-3 py-1 bg-brand-gold/10 border border-brand-gold/20 text-brand-gold text-[9px] tracking-wider hover:bg-brand-gold/20 transition-colors cursor-pointer">
                &ldquo;{query}&rdquo;<X className="h-3 w-3" />
              </button>
            )}
          </div>
        )}

        {/* Result count */}
        <p className="text-[10px] text-brand-gray tracking-wider mb-6">
          {isLoading ? "Carregando produtos..." : `${filtered.length} produto${filtered.length !== 1 ? "s" : ""} encontrado${filtered.length !== 1 ? "s" : ""}`}
        </p>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : filtered.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-24 text-center">
            <div className="h-16 w-16 border border-brand-charcoal-light flex items-center justify-center mb-6">
              <SlidersHorizontal className="h-6 w-6 text-brand-gray/40" />
            </div>
            <h3 className="font-serif text-xl font-light text-white mb-2">Nenhum produto encontrado</h3>
            <p className="text-xs text-brand-gray max-w-sm leading-relaxed mb-6">
              Nenhum produto corresponde aos filtros. Tente ajustar sua busca ou limpar os filtros.
            </p>
            <button onClick={() => { setCategory("all"); setPriceRangeIdx(0); setQuery(""); }}
              className="px-6 py-3 border border-brand-gold/30 text-brand-gold text-[9px] font-bold tracking-[0.2em] uppercase hover:bg-brand-gold hover:text-brand-dark transition-all duration-300 cursor-pointer">
              LIMPAR FILTROS
            </button>
          </motion.div>
        ) : (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </main>
  );
}
