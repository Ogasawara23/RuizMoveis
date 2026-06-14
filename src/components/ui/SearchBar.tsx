"use client";

import React, { useEffect, useState } from "react";
import { Search, X } from "lucide-react";

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
}

export default function SearchBar({ onSearch, placeholder = "Buscar produtos..." }: SearchBarProps) {
  const [value, setValue] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => onSearch(value), 300);
    return () => clearTimeout(timer);
  }, [value, onSearch]);

  return (
    <div className="relative w-full max-w-xl group">
      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
        <Search className="h-4 w-4 text-brand-gray group-focus-within:text-brand-gold transition-colors duration-300" />
      </div>
      <input
        id="product-search"
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-brand-charcoal border border-brand-charcoal-light focus:border-brand-gold/50 pl-11 pr-10 py-3.5 text-sm text-white placeholder-brand-gray/50 outline-none transition-all duration-300 font-sans tracking-wide"
      />
      {value && (
        <button
          onClick={() => setValue("")}
          className="absolute inset-y-0 right-3 flex items-center text-brand-gray hover:text-white transition-colors"
          aria-label="Limpar busca"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
