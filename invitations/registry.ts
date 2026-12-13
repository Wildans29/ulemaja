import type { ComponentType } from "react";
import { sections, type Feature, type InvitationData, type InvitationImage } from "./types";
import { demo as eternal } from "./templates/the-eternal/demo";
import { demo as minimalist } from "./templates/the-minimalist/demo";
import { demo as royale } from "./templates/the-royale/demo";
import { demo as romance } from "./templates/the-romance/demo";
import { demo as cinematic } from "./templates/the-cinematic/demo";
import { demo as golden } from "./templates/golden-hour/demo";
import { demo as javanese } from "./templates/the-javanese/demo";
import { demo as pure } from "./templates/pure-celebration/demo";
import { demo as sacred } from "./templates/sacred-moment/demo";
import { demo as prince } from "./templates/little-prince/demo";
import { demo as enchanted } from "./templates/the-enchanted/demo";

export interface CatalogItem {
  id: number;
  edition: number;
  slug: string;
  name: string;
  category: string;
  style: string;
  price: "Premium" | "Gratis";
  priceValue: number | null;
  thumbnail: InvitationImage;
  preview: { coverImage: string; contentImage: string; desktopImage: string; accentColor: string };
  background: string;
  previewRoute: string;
  demoRoute: string;
  label: string;
  description: string;
}

interface TemplateDefinition extends CatalogItem {
  defaultData: InvitationData;
  theme: InvitationData["theme"];
  supportedFeatures: readonly Feature[];
  loadComponent: () => Promise<{ default: ComponentType<{ data: InvitationData; number: string }> }>;
}

const loadFolio = () => import("./layouts/folio/Template");
const loadEditorial = () => import("./layouts/editorial/Template");

function define(id: number, data: InvitationData, priceValue: number | null, background: string, label: string, description: string, loadComponent: TemplateDefinition["loadComponent"], edition = id): TemplateDefinition {
  const slug = data.templateId;
  return {
    id,
    edition,
    slug,
    name: data.metadata.name,
    category: data.metadata.category,
    style: data.theme.name,
    thumbnail: data.cover,
    priceValue,
    price: priceValue !== 0 ? "Premium" : "Gratis",
    background,
    label,
    description,
    preview: {
      coverImage: `/images/templates/${slug}/preview-cover.webp`,
      contentImage: `/images/templates/${slug}/preview-content.webp`,
      desktopImage: `/images/templates/${slug}/preview-desktop.jpg`,
      accentColor: data.theme.accent,
    },
    previewRoute: `/templates/${slug}`,
    demoRoute: `/demo/${slug}`,
    theme: data.theme,
    defaultData: data,
    supportedFeatures: sections,
    loadComponent,
  };
}

export const templates = [
  define(
    1,
    eternal,
    99000,
    "#E8DFD0",
    "COLLECTION Nº 01",
    "Seperti membuka undangan di atas kertas ivory: ranting olive, daun eucalyptus, dan bingkai champagne gold mengiringi cerita pasangan dari sampul hingga ucapan terakhir.",
    () => import("./templates/the-eternal/Template"),
  ),
  define(
    2,
    minimalist,
    99000,
    "#D8D5CF",
    "EDITION 02",
    "Undangan pernikahan bergaya luxury editorial dengan fotografi monokrom, tipografi elegan, dan komposisi artistik yang terinspirasi majalah premium.",
    () => import("./templates/the-minimalist/Template"),
  ),
  define(7, javanese, 129000, "#38271E", "PUSPA KADATON · 03", "A Living Javanese Heritage — Dari taman teratai menuju pendopo Surakarta, lukisan cat air dan alunan Serambi mengiringi setiap lembar undangan.", () => import("./templates/the-javanese/Template"), 3),
  define(8, royale, null, "#682A3C", "EDITION 04", "Undangan istana dengan monogram, bingkai lengkung, dan garis emas pada burgundy.", loadFolio, 4),
  define(9, romance, null, "#EED3CD", "EDITION 05", "Surat dari taman bunga: kelopak cat air, blush lembut, dan album berbingkai melengkung.", loadFolio, 5),
  define(10, cinematic, null, "#292C31", "EDITION 06", "Sebuah kisah pernikahan dalam bingkai lebar, lanskap dramatis, dan babak-babak pendek.", loadFolio, 6),
  define(3, golden, 129000, "#E5D8C1", "PREMIUM", "Pernikahan dalam tiga bingkai senja. Matahari tembaga, pantulan air, dan tepian seperti pita film membingkai janji pasangan.", loadEditorial, 7),
  define(4, pure, 0, "#EAD9D8", "FREE", "Poster ulang tahun bergaya studio grafis: prisma transparan, lipatan lavender, dan spektrum warna untuk satu orbit baru.", loadEditorial, 8),
  define(5, sacred, 79000, "#D9DED1", "PREMIUM", "Undangan aqiqah dengan ritme serambi, kisi geometri, dan lengkung pirus di atas pasir hangat. Sebuah ruang tenang untuk doa keluarga.", loadEditorial, 9),
  define(6, prince, 0, "#D9E1E9", "FREE", "Atlas antariksa untuk syukuran khitanan: planet bercincin, lintasan komet, dan rasi bintang di langit biru malam.", loadEditorial, 10),
  define(
    11, enchanted, 129000, "#102C38", "MOONLIGHT · 11",
    "Di antara pinus berkabut dan pantulan bulan di danau, seekor rusa bertanduk emas membuka kisah cinta dalam ilustrasi berlapis dan alunan piano.",
    () => import("./templates/the-enchanted/Template"),
  ),
];

const bySlug = new Map(templates.map((template) => [template.slug, template]));
export function getTemplate(slug: string) {
  return bySlug.get(slug === "garden-of-love" ? "the-minimalist" : slug);
}

// Only the serializable card fields cross the catalog's client boundary.
export function catalogItems(): CatalogItem[] {
  return templates.map(({ id, edition, slug, name, category, style, price, priceValue, thumbnail, preview, background, previewRoute, demoRoute, label, description }) => ({
    id,
    edition,
    slug,
    name,
    category,
    style,
    price,
    priceValue,
    thumbnail,
    preview,
    background,
    previewRoute,
    demoRoute,
    label,
    description,
  }));
}
