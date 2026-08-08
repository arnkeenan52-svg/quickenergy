"use client";

import Image from "next/image";
import { useState } from "react";
import { PRODUCT } from "@/lib/product";

export function ProductGallery() {
  const [active, setActive] = useState(0);
  const image = PRODUCT.gallery[active];

  return (
    <div>
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-gray-50">
        <Image
          key={image.src}
          src={image.src}
          alt={image.alt}
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="mt-4 grid grid-cols-6 gap-2 sm:gap-3">
        {PRODUCT.gallery.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`View image ${i + 1}: ${img.alt}`}
            aria-current={i === active}
            className={`relative aspect-square overflow-hidden rounded-lg border-2 transition-colors ${
              i === active
                ? "border-cobalt-600"
                : "border-transparent hover:border-gray-300"
            }`}
          >
            <Image
              src={img.src}
              alt=""
              fill
              sizes="120px"
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
