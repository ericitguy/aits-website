import Image from "next/image";
import type { GalleryImage } from "@/content/gallery";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger } from "@/components/motion/Stagger";

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  if (images.length === 0) {
    return (
      <Reveal>
        <p className="mt-10 rounded-xl border border-dashed border-gray-500/30 p-10 text-center text-gray-500 dark:border-off-white/20 dark:text-off-white/70">
          Photographs from recent training sessions and engagements are being added here shortly.
        </p>
      </Reveal>
    );
  }

  return (
    <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {images.map((image) => (
        <figure key={image.src} className="group overflow-hidden">
          <div className="overflow-hidden rounded-xl bg-gray-50 dark:bg-petrol-800">
            <Image
              src={image.src}
              alt={image.alt}
              width={800}
              height={600}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <figcaption className="mt-3">
            <p className="font-semibold">{image.caption}</p>
            {image.context && (
              <p className="mt-1 text-small text-gray-500 dark:text-off-white/70">
                {image.context}
              </p>
            )}
          </figcaption>
        </figure>
      ))}
    </Stagger>
  );
}
