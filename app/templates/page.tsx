import Catalog from "./Catalog";
import { catalogItems } from "../../invitations/registry";

export const metadata = {title:"Koleksi undangan digital",alternates:{canonical:"/templates"}};

export default function TemplatesPage() {
  return <Catalog designs={catalogItems()} />;
}
