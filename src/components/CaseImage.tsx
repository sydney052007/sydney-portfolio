"use client";

import Image from "next/image";
import { useLang, type Text } from "@/lib/i18n";

export default function CaseImage({ image }: {
  image: { src: string; alt: Text; width: number; height: number };
}) {
  const { t } = useLang();
  return (
    <figure>
      <Image
        src={image.src}
        alt={t(image.alt)}
        width={image.width}
        height={image.height}
        sizes="(min-width: 768px) 480px, 90vw"
        className="h-auto w-full rounded-lg border border-border"
      />
      <figcaption className="mt-2 text-xs text-muted">{t(image.alt)}</figcaption>
    </figure>
  );
}
