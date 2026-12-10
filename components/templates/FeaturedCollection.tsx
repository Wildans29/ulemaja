"use client";

import Link from "next/link";
import { useState } from "react";
import type { CatalogItem } from "../../invitations/registry";
import { TemplateShowcase } from "./TemplateShowcase";
import styles from "./featured-collection.module.css";

const MAX_FEATURED = 3;

const WEDDING_CATEGORIES = new Set(["pernikahan", "modern minimalist", "traditional heritage", "royal classic", "romantic floral", "cinematic editorial"]);

function getCategory(design: CatalogItem) {
  const category = design.category.trim();

  if (WEDDING_CATEGORIES.has(category.toLowerCase())) {
    return "Pernikahan";
  }

  return category;
}

export function FeaturedCollection({ designs }: { designs: CatalogItem[] }) {
  const [activeCategory, setActiveCategory] = useState("Semua");

  const categories = ["Semua", ...new Set(designs.map(getCategory))];

  const filteredDesigns = activeCategory === "Semua" ? designs : designs.filter((design) => getCategory(design) === activeCategory);

  // Ambil satu desain dari setiap kategori.
  const representatives = categories.filter((category) => category !== "Semua").flatMap((category) => designs.filter((design) => getCategory(design) === category).slice(0, 1));

  const featuredDesigns = activeCategory === "Semua" ? [...representatives, ...designs.filter((design) => !representatives.some((item) => item.slug === design.slug))].slice(0, MAX_FEATURED) : filteredDesigns.slice(0, MAX_FEATURED);

  return (
    <div className={styles.collection}>
      <div className={styles.categories} role="group" aria-label="Filter kategori undangan">
        {categories.map((category) => {
          const count = category === "Semua" ? designs.length : designs.filter((design) => getCategory(design) === category).length;

          return (
            <button key={category} type="button" className={`${styles.category} ${activeCategory === category ? styles.active : ""}`} onClick={() => setActiveCategory(category)} aria-pressed={activeCategory === category}>
              {category}

              <span className={styles.count}>{String(count).padStart(2, "0")}</span>
            </button>
          );
        })}
      </div>

      <div className={styles.collectionInfo}>
        <span>{activeCategory === "Semua" ? "DESAIN PILIHAN" : activeCategory.toUpperCase()}</span>

        <span aria-live="polite">
          Menampilkan {featuredDesigns.length} dari {filteredDesigns.length} desain
        </span>
      </div>

      <div key={activeCategory} className={styles.results}>
        <TemplateShowcase designs={featuredDesigns} />
      </div>

      <div className={styles.footer}>
        <p>Temukan lebih banyak desain untuk melengkapi momen istimewa Anda.</p>

        <Link href="/templates" className={styles.viewAll}>
          Lihat Semua Koleksi
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </div>
  );
}
