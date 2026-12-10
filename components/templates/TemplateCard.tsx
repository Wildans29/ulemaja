import Link from "next/link";
import { displayPrice } from "../../invitations/pricing";
import type { CatalogItem } from "../../invitations/registry";
import { DualPhoneMockup } from "./DualPhoneMockup";
import styles from "./showcase.module.css";

export function TemplateCard({ design }: { design: CatalogItem }) {
  return (
    <article className={styles.card}>
      <Link className={styles.artLink} href={design.previewRoute} aria-label={`Lihat detail ${design.name}`}>
        <DualPhoneMockup design={design} />
      </Link>
      <div className={styles.meta}><span>{design.category}</span><span>{design.price}</span></div>
      <h3>{design.name}</h3>
      <p className={styles.styleName}>{design.description}</p>
      <div className={styles.actions}>
        <span>{displayPrice(design.priceValue)}</span>
        <Link href={design.demoRoute} aria-label={`Live Preview ${design.name}`}>Live Preview <span aria-hidden="true">↗</span></Link>
      </div>
    </article>
  );
}
