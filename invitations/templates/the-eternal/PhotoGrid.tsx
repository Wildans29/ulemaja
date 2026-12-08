import { Gallery, GalleryImage } from "../../shared/Gallery";
import type { InvitationImage } from "../../types";

export function PhotoGrid({ images }: { images: InvitationImage[] }) {
  return <Gallery images={images}>{({ open }) => (
    <div className="eternal-gallery mt-16 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
      {images.map((photo, index) => (
        <button
          key={photo.src}
          type="button"
          onClick={event => open(index, event.currentTarget)}
          aria-label={`Lihat ${photo.title}`}
          className="group botanical-photo-frame relative flex aspect-[4/5] items-center justify-center overflow-hidden bg-[#E8DFD0] transition duration-500 hover:shadow-xl"
        >
          <span className="font-serif text-6xl italic text-[#A58A60]/60">{index + 1}</span>

          <GalleryImage fill
            sizes="(max-width: 767px) 80vw, 480px" src={photo.src}
            alt={photo.alt}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
          />

          <span className="absolute inset-0 bg-gradient-to-t from-[#17231D]/70 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

          <span className="absolute bottom-5 left-0 right-0 text-[8px] tracking-[2px] text-white opacity-0 transition duration-500 group-hover:opacity-100">{photo.title.toUpperCase()}</span>
        </button>
      ))}
    </div>
  )}</Gallery>;
}
