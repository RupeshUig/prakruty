"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Camera } from "lucide-react";

interface ImageSlotProps {
  src?: string;
  alt: string;
  label: string;
  aspectRatio?: "16/9" | "4/3" | "1/1" | "9/16" | "3/2";
  recommendedResolution?: string;
  className?: string;
  priority?: boolean;
}

export const ImageSlot: React.FC<ImageSlotProps> = ({
  src,
  alt,
  label,
  aspectRatio = "16/9",
  recommendedResolution,
  className = "",
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);

  const aspectClassMap = {
    "16/9": "aspect-[16/9]",
    "4/3": "aspect-[4/3]",
    "1/1": "aspect-square",
    "9/16": "aspect-[9/16]",
    "3/2": "aspect-[3/2]",
  };

  const currentAspect = aspectClassMap[aspectRatio] || "aspect-[16/9]";

  if (src && !hasError) {
    return (
      <div className={`relative overflow-hidden rounded-xl border border-[var(--border-subdued)] bg-[var(--bg-surface-subdued)] ${currentAspect} ${className}`}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
          onError={() => setHasError(true)}
        />
      </div>
    );
  }

  // Labelled slot with exact aspect ratio and zero abstract gradient blobs
  return (
    <div
      role="region"
      aria-label={`Labelled image slot: ${label}`}
      className={`relative flex flex-col items-center justify-center p-6 text-center border-2 border-dashed border-[var(--border-subdued)] bg-[var(--bg-surface-subdued)] rounded-xl ${currentAspect} ${className}`}
    >
      <div className="flex flex-col items-center max-w-sm gap-2">
        <div className="p-3 rounded-full bg-[var(--bg-surface)] text-[var(--brand-leaf)] border border-[var(--border-subdued)]">
          <Camera className="w-5 h-5" aria-hidden="true" />
        </div>
        <p className="text-xs font-semibold text-[var(--brand-leaf)] uppercase tracking-wider">
          Labelled Photo Slot
        </p>
        <p className="text-sm font-medium text-[var(--text-primary)]">
          {label}
        </p>
        {recommendedResolution && (
          <p className="text-xs text-[var(--text-muted)] font-mono">
            Aspect {aspectRatio} · {recommendedResolution}
          </p>
        )}
      </div>
    </div>
  );
};
