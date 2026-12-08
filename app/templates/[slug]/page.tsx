import Link from "next/link";
import Image from "next/image";
import { getTemplate } from "../../../invitations/registry";
import { notFound } from "next/navigation";
import { Suspense } from "react";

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

  return (
    <main className="min-h-screen bg-[#F8F6F0] text-[#263B32]">
      {/* NAVBAR */}

      <header className="sticky top-0 z-40 border-b border-[#E8E2D7] bg-[#F8F6F0]/95 backdrop-blur">
        <div className="mx-auto flex h-[76px] max-w-[1200px] items-center justify-between px-5 md:px-10">
          <Link href="/" className="font-serif text-2xl font-bold tracking-[3px]">
            ULEMAJA<span className="text-[#B99A69]">.</span>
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
          <div className="relative flex min-h-[540px] items-center justify-center overflow-hidden p-8 md:min-h-[680px]" style={{ backgroundColor: template.background }}>
            <span className="absolute left-5 top-5 bg-white/90 px-4 py-2 text-[9px] tracking-[2px] text-[#263B32]">{template.label}</span>

            <figure className="w-[84%] max-w-[370px] shadow-xl">
              <Image width={400} height={500} sizes="(max-width: 480px) 66vw, 370px" src={template.thumbnail.src} alt={template.thumbnail.alt} className="h-auto w-full" />
              {template.id !== 1 && <figcaption className="bg-[#faf7ef] px-2 py-3 text-center font-serif">{template.defaultData.metadata.subject}</figcaption>}
            </figure>

            <div className="absolute bottom-5 right-5 text-[8px] tracking-[2px] text-[#77776D]">ULEMAJA COLLECTION</div>
          </div>

          <p className="mt-4 text-center text-[9px] tracking-[2px] text-[#999386]">TEMPLATE PREVIEW · ILUSTRASI DESAIN</p>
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
              {["Desain responsif", "Galeri interaktif", "Informasi acara", "Google Maps", "Konfirmasi RSVP", "Wedding Gift", "Ucapan tamu"].map((feature) => (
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

      {/* FOOTER */}

      <footer className="mt-8 bg-[#202F29] px-5 py-12 text-center text-[#E8DFD0]">
        <p className="font-serif text-3xl tracking-[4px]">ULEMAJA.</p>

        <p className="mt-3 font-serif text-sm italic text-[#C8B18B]">Setiap Momen, Ada Cerita.</p>

        <p className="mt-8 text-[9px] text-[#AEB5AA]">© 2026 ULEMAJA. All rights reserved.</p>
      </footer>
    </main>
  );
}
