"use client";

import { useEffect, useRef, useState } from "react";

interface ShimmerImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  skeletonClassName?: string;
  priority?: boolean;
  dark?: boolean;
}

export default function ShimmerImage({
  src,
  alt,
  className = "",
  wrapperClassName = "",
  skeletonClassName = "",
  priority = false,
  dark = false,
}: ShimmerImageProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [prevSrc, setPrevSrc] = useState(src);

  if (prevSrc !== src) {
    setPrevSrc(src);
    setLoaded(false);
  }

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      const id = requestAnimationFrame(() => setLoaded(true));
      return () => cancelAnimationFrame(id);
    }
  }, [src]);

  return (
    <div className={`relative overflow-hidden ${wrapperClassName}`}>
      {/* Shimmer skeleton overlay */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 transition-opacity duration-500 pointer-events-none ${
          dark ? "shimmer-skeleton-dark" : "shimmer-skeleton"
        } ${skeletonClassName} ${loaded ? "opacity-0" : "opacity-100"}`}
      />
      {/* Actual image */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          loaded
            ? "opacity-100 blur-0 scale-100"
            : "opacity-0 blur-[6px] scale-[1.03]"
        } ${className}`}
      />
    </div>
  );
}
