import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getTemplate } from "../../../invitations/registry";
import { guestName } from "../../../invitations/shared/experience";
import Link from "next/link";

export const metadata = { robots: {index:false,follow:true}, referrer:"no-referrer" } as const;
type Props = PageProps<"/demo/[slug]">;
export default function DemoPage(props: Props) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen flex items-center justify-center bg-[#F8F5EC]">
          <p className="font-serif text-xl text-[#263B32]">Menyiapkan undangan...</p>
        </main>
      }
    >
      <DemoContent {...props} />
    </Suspense>
  );
}

async function DemoContent({ params, searchParams }: Props) {
  const { slug } = await params;

  const template = getTemplate(slug);
  if (!template) notFound();
  const { default: Template } = await template.loadComponent();
  const base = template.defaultData;
  const recipient = base.personalization?.enabled ? guestName((await searchParams).to) : "";
  const data = recipient ? {...base,guest:{...base.guest,name:recipient}} : base;
  return <><Template key={`${slug}:${recipient}`} data={data} number={String(template.edition).padStart(2, "0")} />
    <aside aria-label="Navigasi demo" className="bg-[#182e24] px-6 py-4 text-center text-sm text-[#f8f5ec]"><Link className="inline-flex min-h-11 items-center" href="/templates">← Kembali ke katalog ULEMAJA</Link></aside></>;
}
