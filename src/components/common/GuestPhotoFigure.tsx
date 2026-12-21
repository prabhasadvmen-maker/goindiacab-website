import Image from "next/image";
import type { GuestPhoto } from "@/src/data/intlPhotos";

/** A guest photo floated beside the text it illustrates; full width on phones. */
export function GuestPhotoFigure({ photo, priority }: { photo: GuestPhoto; priority?: boolean }) {
  const wide = photo.width > photo.height;
  return (
    <figure className={`mb-4 sm:float-end sm:ms-6 ${wide ? "sm:w-80" : "sm:w-56"}`}>
      <Image src={photo.src} alt={photo.alt} title={photo.caption} width={photo.width} height={photo.height} sizes={wide ? "(max-width: 640px) 100vw, 320px" : "(max-width: 640px) 100vw, 224px"} priority={priority} className="w-full h-auto rounded-2xl border border-border" />
      <figcaption className="text-xs font-semibold text-gray-500 text-center mt-2">{photo.caption}</figcaption>
    </figure>
  );
}
