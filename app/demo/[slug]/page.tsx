import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getTemplate } from "../../../invitations/registry";

export default function DemoPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen flex items-center justify-center bg-[#F8F5EC]">
          <p className="font-serif text-xl text-[#263B32]">Menyiapkan undangan...</p>
        </main>
      }
    >
      <DemoContent params={params} />
    </Suspense>
  );
}

async function DemoContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const template = getTemplate(slug);
  if (!template) notFound();
  const { default: Template } = await template.loadComponent();
  return <Template key={slug} data={template.defaultData} number={String(template.edition).padStart(2, "0")} />;
}
