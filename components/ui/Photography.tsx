import Image from "next/image";
import { photos, type PhotoKey } from "@/lib/data/photography";

export default function Photography({ photo, priority = false, sizes = "(min-width: 1024px) 60vw, 100vw", decorative = false }: {
  photo: PhotoKey; priority?: boolean; sizes?: string; decorative?: boolean;
}) {
  const item = photos[photo];
  return <Image src={item.image} alt={decorative ? "" : item.alt} priority={priority} sizes={sizes}
    placeholder="blur" className="real-photo" style={{ objectPosition: item.position }} />;
}
