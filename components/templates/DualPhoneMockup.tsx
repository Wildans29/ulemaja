import type { CSSProperties } from "react";
import type { CatalogItem } from "../../invitations/registry";
import { SmartphoneMockup } from "./SmartphoneMockup";
import styles from "./showcase.module.css";

export function DualPhoneMockup({ design, featured = false }: { design: CatalogItem; featured?: boolean }) {
  const theme = { "--backdrop": design.background, "--accent": design.preview.accentColor } as CSSProperties;
  return (
    <div className={styles.stage} data-template={design.slug} style={theme}>
      <span className={styles.edition}>ULEMAJA · Nº {String(design.edition).padStart(2, "0")}</span>
      <SmartphoneMockup src={design.preview.contentImage} alt={`Isi undangan ${design.name}`} position="content" featured={featured} />
      <SmartphoneMockup src={design.preview.coverImage} alt={`Sampul ${design.name}`} position="cover" featured={featured} />
      <span className={styles.imprint} aria-hidden="true">UM / STUDIO</span>
    </div>
  );
}
