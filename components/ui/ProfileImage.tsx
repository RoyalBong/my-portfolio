"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * Shows the optimized portrait, falling back to the SVG placeholder if the
 * raster asset is missing. A static src avoids the old runtime HEAD probing.
 */
export function ProfileImage({
  className = "",
  imgClassName = "",
  sizes = "(max-width: 768px) 100vw, 400px",
}: {
  className?: string;
  imgClassName?: string;
  /** Lets callers request a smaller srcset for compact renders (e.g. avatars). */
  sizes?: string;
}) {
  const [src, setSrc] = useState("/shayan-dutta-profile.png");

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={src}
        alt="Shayan Dutta - Cloud Architect Enthusiast"
        width={900}
        height={1162}
        priority
        sizes={sizes}
        unoptimized={src.endsWith(".svg")}
        onError={() => setSrc("/profile.svg")}
        className={`object-cover object-center ${imgClassName}`}
      />
    </div>
  );
}
