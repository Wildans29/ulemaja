"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { BrandMark } from "../../components/BrandMark";
import { TemplateShowcase } from "../../components/templates/TemplateShowcase";
import type { CatalogItem } from "../../invitations/registry";


export default function Catalog({ designs }: { designs: CatalogItem[] }) {
  const categories = ["Semua", ...new Set(designs.map(design => design.category))];
  const [category, setCategory] = useState("Semua");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Terbaru");

  const filteredDesigns = useMemo(() => {
    return designs
      .filter((design) => {
        const matchCategory = category === "Semua" || design.category === category;

        const matchSearch = design.name.toLowerCase().includes(search.toLowerCase());

        const matchFilter = filter === "Terbaru" || filter === "Harga terendah" || (filter === "Premium" && design.price === "Premium") || (filter === "Gratis" && design.price === "Gratis");

        return matchCategory && matchSearch && matchFilter;
      })
      .sort((a, b) => {
        if (filter === "Harga terendah") {
          return (a.priceValue ?? Infinity) - (b.priceValue ?? Infinity);
        }
        return a.edition - b.edition;
      });
  }, [designs, category, search, filter]);

  return (
    <main className="min-h-screen bg-[#F8F6F0] text-[#263B32]">
      <header className="sticky top-0 z-30 border-b border-[#e8e2d7] bg-[#F8F6F0]/95 backdrop-blur">
        <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between px-6 md:px-12">
          <Link href="/" className="font-serif text-2xl font-bold tracking-[3px]">
            <BrandMark/>ULEMAJA<span className="text-[#B99A69]">.</span>
            <span className="mt-1 block font-sans text-[8px] font-normal tracking-[3px]">DIGITAL INVITATION</span>
          </Link>

          <nav className="hidden items-center gap-9 text-xs md:flex">
            <Link href="/">Beranda</Link>
            <Link href="/templates" className="text-[#B99A69]">
              Koleksi
            </Link>
            <Link href="/#features">Fitur</Link>
            <Link href="/#faq">FAQ</Link>
          </nav>

          <Link href="/#templates" className="bg-[#263B32] px-5 py-3 text-[11px] text-white">
            Koleksi pilihan
          </Link>
        </div>
      </header>

      <section className="border-b border-[#e9e3d8] px-6 py-16 text-center md:py-24">
        <p className="text-[10px] tracking-[4px] text-[#A58A60]">THE ART OF INVITATION</p>

        <h1 className="mt-6 font-serif text-4xl leading-tight md:text-6xl">
          Temukan desain <em className="text-[#B99A69]">favoritmu.</em>
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#85847A]">Koleksi undangan digital yang dirancang dengan detail, untuk setiap momen istimewa dalam hidupmu.</p>

        <div className="mx-auto mt-9 flex max-w-xl items-center border border-[#ddd5c6] bg-white">
          <span className="pl-5 text-[#A58A60]">⌕</span>
          <input value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Cari desain undangan" placeholder="Cari desain undangan..." className="h-12 w-full bg-transparent px-4 text-sm outline-none" />
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-6 py-12 md:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <p className="text-[9px] tracking-[3px] text-[#A58A60]">EXPLORE OUR COLLECTION</p>
            <h2 className="mt-2 font-serif text-3xl">Koleksi undangan</h2>
          </div>

          <select aria-label="Urutkan atau filter desain" value={filter} onChange={(e) => setFilter(e.target.value)} className="h-11 border border-[#ddd5c6] bg-transparent px-4 text-xs outline-none">
            <option>Terbaru</option>
            <option>Premium</option>
            <option>Gratis</option>
            <option>Harga terendah</option>
          </select>
        </div>

        <div className="mt-9 flex gap-3 overflow-x-auto pb-3">
          {categories.map((item) => (
            <button
              key={item}
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className={`shrink-0 border px-5 py-3 text-xs transition ${category === item ? "border-[#263B32] bg-[#263B32] text-white" : "border-[#ded8cb] text-[#77776D] hover:border-[#263B32]"}`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-9 flex items-center justify-between border-b border-[#e7e1d5] pb-4">
          <p className="text-xs text-[#77776D]">Menampilkan {filteredDesigns.length} desain</p>
          <p className="text-[9px] tracking-[2px] text-[#A58A60]">DESIGNED WITH LOVE</p>
        </div>

        <div className="mt-8"><TemplateShowcase designs={filteredDesigns} /></div>

        {filteredDesigns.length === 0 && (
          <div className="py-24 text-center">
            <p className="font-serif text-2xl">Desain tidak ditemukan.</p>
            <p className="mt-3 text-sm text-[#85847A]">Coba kata kunci atau kategori lainnya.</p>
            <button
              onClick={() => {
                setSearch("");
                setCategory("Semua");
                setFilter("Terbaru");
              }}
              className="mt-6 border border-[#263B32] px-5 py-3 text-xs"
            >
              Reset pencarian
            </button>
          </div>
        )}
      </section>

      <footer className="bg-[#202F29] px-6 py-12 text-center text-[#E8DFD0]">
        <p className="font-serif text-3xl tracking-[4px]">ULEMAJA.</p>
        <p className="mt-3 text-xs italic text-[#C8B18B]">Setiap Momen, Ada Cerita.</p>
        <p className="mt-8 text-[9px] text-[#AEB5AA]">© 2026 ULEMAJA. All rights reserved.</p>
      </footer>
    </main>
  );
}
