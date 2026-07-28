"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play, Shield } from "lucide-react";

export interface ProductHeroSlide {
  src: string;
  alt: string;
  caption: string;
  position?: string;
}

interface ProductHeroCarouselProps {
  slides: readonly ProductHeroSlide[];
}

const AUTOPLAY_INTERVAL = 6000;

export default function ProductHeroCarousel({ slides }: ProductHeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusWithin, setIsFocusWithin] = useState(false);

  const hasMultipleSlides = slides.length > 1;

  useEffect(() => {
    if (!hasMultipleSlides || !isPlaying || isHovered || isFocusWithin) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, AUTOPLAY_INTERVAL);

    return () => window.clearInterval(interval);
  }, [hasMultipleSlides, isFocusWithin, isHovered, isPlaying, slides.length]);

  useEffect(() => {
    if (activeIndex >= slides.length) setActiveIndex(0);
  }, [activeIndex, slides.length]);

  const showSlide = (index: number) => {
    setActiveIndex((index + slides.length) % slides.length);
  };

  return (
    <div
      className="relative h-[420px] overflow-hidden rounded-t-2xl lg:h-[480px]"
      role="region"
      aria-roledescription="carousel"
      aria-label="Product application images"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocusWithin(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsFocusWithin(false);
      }}
    >
      {slides.map((slide, index) => (
        <div
          key={slide.src}
          className={`absolute inset-0 transition-opacity duration-500 ${index === activeIndex ? "opacity-100" : "pointer-events-none opacity-0"}`}
          aria-hidden={index !== activeIndex}
        >
          <Image
            src={slide.src}
            alt={index === activeIndex ? slide.alt : ""}
            fill
            sizes="(max-width: 1023px) 100vw, 50vw"
            className={`object-cover ${slide.position ?? "object-[center_30%]"}`}
            priority={index === 0}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F2744]/60 to-transparent" />
        </div>
      ))}

      <div className="absolute bottom-6 left-6 right-6 z-10 flex items-end justify-between gap-4">
        <div className="inline-flex max-w-[calc(100%-7rem)] items-center gap-2 rounded-lg border border-white/10 bg-[#0F2744]/80 px-4 py-2.5 backdrop-blur-sm">
          <Shield className="h-4 w-4 shrink-0 text-[#93C5FD]" aria-hidden="true" />
          <span className="text-xs font-semibold text-white">{slides[activeIndex]?.caption}</span>
        </div>

        {hasMultipleSlides && (
          <div className="flex shrink-0 gap-1.5">
            <button
              type="button"
              onClick={() => showSlide(activeIndex - 1)}
              className="inline-flex h-9 w-9 items-center justify-center rounded bg-[#0F2744]/80 text-white transition-colors hover:bg-[#0F2744] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              aria-label="Show previous image"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setIsPlaying((current) => !current)}
              className="inline-flex h-9 w-9 items-center justify-center rounded bg-[#0F2744]/80 text-white transition-colors hover:bg-[#0F2744] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              aria-label={isPlaying ? "Pause image rotation" : "Resume image rotation"}
            >
              {isPlaying ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
            </button>
            <button
              type="button"
              onClick={() => showSlide(activeIndex + 1)}
              className="inline-flex h-9 w-9 items-center justify-center rounded bg-[#0F2744]/80 text-white transition-colors hover:bg-[#0F2744] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              aria-label="Show next image"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {hasMultipleSlides && (
        <div className="absolute right-6 top-6 z-10 flex gap-2" aria-label="Choose product image">
          {slides.map((slide, index) => (
            <button
              key={`${slide.src}-dot`}
              type="button"
              onClick={() => showSlide(index)}
              className={`h-2.5 rounded-full border border-white transition-all ${index === activeIndex ? "w-7 bg-white" : "w-2.5 bg-white/40 hover:bg-white/70"}`}
              aria-label={`Show image ${index + 1} of ${slides.length}`}
              aria-current={index === activeIndex ? "true" : undefined}
            />
          ))}
        </div>
      )}
    </div>
  );
}
