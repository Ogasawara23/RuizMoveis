import type { Metadata } from "next";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/sections/Footer";
import ProductsPage from "./ProductsPage";

export const metadata: Metadata = {
  title: "Produtos | Ruiz Móveis — Catálogo de Mobiliário Premium",
  description: "Explore o catálogo completo de móveis planejados sob medida da Ruiz Móveis. Cozinhas, livings, closets e dormitórios de alto padrão em Santa Catarina.",
};

export default function Page() {
  return (
    <>
      <Navbar />
      <ProductsPage />
      <Footer />
    </>
  );
}
