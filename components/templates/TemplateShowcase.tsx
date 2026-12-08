import type { CatalogItem } from "../../invitations/registry";
import { TemplateCard } from "./TemplateCard";
import styles from "./showcase.module.css";

export function TemplateShowcase({ designs }: { designs: CatalogItem[] }) {
  return <div className={styles.grid}>{designs.map(design => <TemplateCard key={design.slug} design={design} />)}</div>;
}
