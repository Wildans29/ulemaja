<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

## Pengembangan template ULEMAJA

- Bagikan tautan umum secara default. `includeGuest` mengizinkan opsi personal, bukan persetujuan untuk membagikan nama secara otomatis. Jumlah tamu hanya untuk kehadiran afirmatif; validasi ulang kombinasi pada submit.
- Ikuti `docs/FRONTEND_RELEASE_CHECKLIST.md` sebelum rilis. Jalankan tes unit dan E2E terhadap build produksi; samakan urutan navigasi dengan DOM.

- Fitur Phase 2 opsional pada `InvitationData`: timeline, kalender, dress code, streaming, berbagi, personalisasi dan pengaturan audio. Render dari konfigurasi yang sama dengan navigasi. Baca `to` di dalam Suspense, jangan cache data penerima. Jangan mengaktifkan audio/streaming demo tanpa sumber sah.

- Homepage mengkurasi edisi 01–06 dari registry. Pertahankan alias `garden-of-love` ke `the-minimalist`. Enam galeri berbeda adalah standar **demo**, bukan validasi minimum `InvitationData`. Gunakan `gallery-01.webp` … `gallery-06.webp` dan dokumentasikan placeholder di `docs/GALLERY_ASSET_PROMPTS.md`.

- Setiap renderer mendukung 15 bagian: cover, navigasi, hero, kutipan, mempelai, countdown, acara, Maps, galeri, RSVP, Wedding Gift, guestbook, penutup, musik, dan branding. Gunakan `WeddingGift` bersama untuk transfer bank dan hadiah fisik; sinkronkan navigasi dengan `giftMethods(data)`. Demo hanya memakai data hadiah fiktif.

- The Eternal adalah master perilaku. Pertahankan URL, identitas visual dan interaksi produk yang sudah ada. Jangan membuat desain baru tanpa persetujuan.
- Baca `docs/TEMPLATE_ARCHITECTURE.md`, `docs/TEMPLATE_DEVELOPMENT_GUIDE.md`, dan `docs/DESIGN_STANDARDS.md` sebelum mengubah kontrak, template, atau registry.
- Satu kontrak serializable: `InvitationData` di `invitations/types.ts`. Data awal di `invitations/templates/<slug>/demo.ts`; daftar produk bersumber dari `invitations/registry.ts`. Jangan menduplikasi metadata di route.
- Gunakan `invitations/shared/` untuk timer, form, guestbook, galeri, modal, audio, peta, dan lifecycle. Komposisi visual milik template. Isolasi CSS dan simpan gambar di `public/images/templates/<slug>/`.
- Hormati sakelar section, reduced motion, fokus keyboard dan state lokal per undangan. Jaga batas frontend; backend memerlukan permintaan terpisah.
- Verifikasi lint, TypeScript, build produksi, alur katalog → preview → demo, dan responsive sebelum menyatakan selesai.
- Untuk kartu homepage dan katalog gunakan `TemplateShowcase` / `TemplateCard` di `components/templates/`. `DualPhoneMockup` dan `SmartphoneMockup` memakai dua screenshot WebP aktual per slug, bukan iframe. Perbarui screenshot bila desain demo berubah.
