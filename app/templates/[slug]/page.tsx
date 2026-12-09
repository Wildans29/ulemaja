import Link from "next/link";
import { BrandMark } from "../../../components/BrandMark";
import { calendarEvent, streamUrl } from "../../../invitations/shared/experience";
import type { Metadata } from "next";
import { catalogItems, getTemplate } from "../../../invitations/registry";
import { DualPhoneMockup } from "../../../components/templates/DualPhoneMockup";
import { PreviewSwitch } from "../../../components/templates/PreviewSwitch";
import { notFound } from "next/navigation";
import { Suspense } from "react";

export function generateStaticParams() {
  return catalogItems().map(({slug})=>({slug}));
}

export async function generateMetadata({params}: PageProps<"/templates/[slug]">): Promise<Metadata> {
  const item = getTemplate((await params).slug);
  if (!item) notFound();
  const title = `${item.name} — ${item.category}`;
  return {title, description:item.description, alternates:{canonical:item.previewRoute}, openGraph:{
    title, description:item.description, url:item.previewRoute, siteName:"ULEMAJA", locale:"id_ID", type:"website",
    images:[{url:item.preview.desktopImage,width:1200,height:630,alt:`Pratinjau ${item.name}`}],
  }};
}

export default function TemplatePreview({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#F8F6F0] flex items-center justify-center">
          <p className="font-serif text-xl text-[#263B32]">Menyiapkan undangan...</p>
        </main>
      }
    >
      <TemplatePreviewContent params={params} />
    </Suspense>
  );
}

async function TemplatePreviewContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const template = getTemplate(slug);
  if (!template) notFound();
  const formattedPrice = template.priceValue === null ? "Belum ditetapkan" : template.priceValue ? `Rp ${template.priceValue.toLocaleString("id-ID")}` : "Gratis";
  const data = template.defaultData;
  const features = [
    ["Desain responsif",true], ["Galeri interaktif",data.visible.gallery && data.gallery.length],
    ["Informasi acara",data.visible.events], ["Google Maps",data.visible.maps], ["Konfirmasi RSVP",data.visible.rsvp],
    ["Wedding Gift",data.weddingGift?.enabled && data.visible.weddingGift !== false], ["Ucapan tamu",data.visible.guestbook],
    ["Love Story",data.loveStory?.enabled && data.loveStory.milestones.length],
    ["Save the Date",calendarEvent(data)], ["Dress code",data.dressCode?.enabled], ["Siaran",streamUrl(data)],
    ["Undangan personal",data.personalization?.enabled], ["Bagikan undangan",data.sharing?.enabled],
  ] as const;

  return (
    <main className="min-h-screen bg-[#F8F6F0] text-[#263B32]">
      {/* NAVBAR */}

      <header className="sticky top-0 z-40 border-b border-[#E8E2D7] bg-[#F8F6F0]/95 backdrop-blur">
        <div className="mx-auto flex h-[76px] max-w-[1200px] items-center justify-between px-5 md:px-10">
          <Link href="/" className="font-serif text-2xl font-bold tracking-[3px]">
            <BrandMark/>ULEMAJA<span className="text-[#B99A69]">.</span>
            <span className="mt-1 block font-sans text-[8px] font-normal tracking-[3px]">DIGITAL INVITATION</span>
          </Link>

          <Link href="/templates" className="text-xs text-[#77776D] transition hover:text-[#B99A69]">
            ← Kembali ke koleksi
          </Link>
        </div>
      </header>

      {/* BREADCRUMB */}

      <div className="mx-auto max-w-[1200px] px-5 pt-8 text-[10px] tracking-wide text-[#89877C] md:px-10">
        <Link href="/" className="hover:text-[#B99A69]">
          Beranda
        </Link>
        <span className="mx-3">/</span>
        <Link href="/templates" className="hover:text-[#B99A69]">
          Koleksi
        </Link>
        <span className="mx-3">/</span>
        <span className="text-[#263B32]">{template.name}</span>
      </div>

      {/* MAIN CONTENT */}

      <section className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-5 py-12 md:grid-cols-[1.15fr_0.85fr] md:gap-16 md:px-10 md:py-16">
        {/* TEMPLATE VISUAL */}

        <div>
          <PreviewSwitch desktop={template.preview.desktopImage} name={template.name}><DualPhoneMockup design={template} featured/></PreviewSwitch>
          <p className="mt-4 text-center text-xs text-stone-600">Pratinjau dari demo {template.name}</p>
        </div>

        {/* TEMPLATE INFORMATION */}

        <div className="flex flex-col justify-center">
          <p className="text-[10px] tracking-[3px] text-[#B99A69]">ULEMAJA COLLECTION</p>

          <h1 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">{template.name}</h1>

          <p className="mt-4 text-[10px] tracking-[2px] text-[#92846B]">
            {template.category.toUpperCase()} · {template.style.toUpperCase()}
          </p>

          <div className="my-8 h-px w-full bg-[#E5DED0]" />

          <p className="text-sm leading-8 text-[#77776D]">{template.description}</p>

          <div className="mt-9">
            <p className="text-[10px] tracking-[2px] text-[#999386]">HARGA TEMPLATE</p>

            <p className="mt-2 font-serif text-3xl text-[#263B32]">{formattedPrice}</p>
          </div>

          <div className="my-8 border-y border-[#E5DED0] py-7">
            <p className="mb-5 text-[10px] tracking-[2px] text-[#92846B]">FITUR TEMPLATE</p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {features.filter(([,show])=>show).map(([feature]) => (
                <div key={feature} className="flex items-center gap-3 text-xs text-[#66685F]">
                  <span className="text-[#B99A69]">✦</span>
                  {feature}
                </div>
              ))}
            </div>
          </div>

          <Link href={template.demoRoute} className="mb-3 flex min-h-[55px] items-center justify-center gap-3 border border-[#263B32] px-6 text-xs tracking-wide text-[#263B32] transition hover:bg-[#EDE8DC]">
            Lihat Live Preview
            <span>↗</span>
          </Link>

          <p className="mt-4 text-center text-[10px] leading-6 text-[#928F83]">Jelajahi demo interaktif untuk melihat desain dan fitur undangan.</p>

          <Link href="/templates" className="mt-7 text-center text-xs text-[#8B806B] underline underline-offset-4">
            Jelajahi desain lainnya
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-8"><h2 className="font-serif text-2xl">Pilihan lain dari koleksi</h2>
        <div className="mt-3 flex flex-wrap gap-3">{catalogItems().filter(item=>item.id!==template.id).slice(0,3).map(item=><Link key={item.id} className="rounded-full border px-5 py-3 text-sm" href={item.previewRoute}>{item.name} ↗</Link>)}</div>
      </section>

      <footer className="mt-8 bg-[#202F29] px-5 py-12 text-center text-[#E8DFD0]">
        <p className="font-serif text-3xl tracking-[4px]">ULEMAJA.</p>

        <p className="mt-3 font-serif text-sm italic text-[#C8B18B]">Setiap Momen, Ada Cerita.</p>

        <p className="mt-8 text-[9px] text-[#AEB5AA]">© 2026 ULEMAJA. All rights reserved.</p>
      </footer>
    </main>
  );
}
