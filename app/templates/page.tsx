import Catalog from "./Catalog";
import { catalogItems } from "../../invitations/registry";

export default function TemplatesPage() {
  return <Catalog designs={catalogItems()} />;
}
