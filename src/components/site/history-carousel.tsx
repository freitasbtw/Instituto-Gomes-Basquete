"use client"

import Image from "next/image"
import { ChevronLeft, ChevronRight, Images } from "lucide-react"
import { useRef, useState } from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type HistoryPhoto = {
  src: string
  alt: string
}

type HistoryCarouselProps = {
  photos: HistoryPhoto[]
  title: string
}

export function HistoryCarousel({ photos, title }: HistoryCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const touchStartX = useRef<number | null>(null)
  const hasMultiplePhotos = photos.length > 1
  const activePhoto = photos[activeIndex]

  function showPrevious() {
    setActiveIndex((current) => (current - 1 + photos.length) % photos.length)
  }

  function showNext() {
    setActiveIndex((current) => (current + 1) % photos.length)
  }

  function handleTouchEnd(clientX: number) {
    if (touchStartX.current === null) return

    const distance = clientX - touchStartX.current
    touchStartX.current = null

    if (Math.abs(distance) < 48) return
    if (distance > 0) showPrevious()
    else showNext()
  }

  return (
    <div
      className="min-w-0"
      role="region"
      aria-roledescription="carrossel"
      aria-label={`Fotos: ${title}`}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault()
          showPrevious()
        }
        if (event.key === "ArrowRight") {
          event.preventDefault()
          showNext()
        }
      }}
    >
      <div
        className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-neutral-950 shadow-[0_20px_50px_rgba(15,15,15,0.14)] md:aspect-[16/10]"
        onTouchStart={(event) => {
          touchStartX.current = event.touches[0]?.clientX ?? null
        }}
        onTouchEnd={(event) => handleTouchEnd(event.changedTouches[0]?.clientX ?? 0)}
      >
        <Image
          key={activePhoto.src}
          src={activePhoto.src}
          alt={activePhoto.alt}
          fill
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="object-contain"
        />

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/80 via-black/25 to-transparent px-4 pt-20 pb-4 text-white">
          <p className="line-clamp-2 max-w-xl text-sm leading-5 text-white/90">
            {activePhoto.alt}
          </p>
          <span
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-black/55 px-3 py-1.5 text-xs font-semibold backdrop-blur"
            aria-live="polite"
          >
            <Images className="size-3.5" />
            {activeIndex + 1} de {photos.length}
          </span>
        </div>

        {hasMultiplePhotos ? (
          <>
            <Button
              type="button"
              variant="secondary"
              size="icon-lg"
              className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-white/92 text-neutral-950 shadow-lg hover:bg-white"
              aria-label="Ver foto anterior"
              onClick={showPrevious}
            >
              <ChevronLeft className="size-5" />
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="icon-lg"
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-white/92 text-neutral-950 shadow-lg hover:bg-white"
              aria-label="Ver próxima foto"
              onClick={showNext}
            >
              <ChevronRight className="size-5" />
            </Button>
          </>
        ) : null}
      </div>

      {hasMultiplePhotos ? (
        <div
          className="mt-3 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:thin]"
          aria-label="Selecionar foto"
        >
          {photos.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              className={cn(
                "relative aspect-[4/3] w-20 shrink-0 overflow-hidden rounded-lg bg-neutral-100 ring-2 ring-transparent ring-offset-2 transition sm:w-24",
                index === activeIndex
                  ? "ring-[#f05a28]"
                  : "opacity-65 hover:opacity-100 focus-visible:opacity-100"
              )}
              aria-label={`Ver foto ${index + 1} de ${photos.length}`}
              aria-current={index === activeIndex ? "true" : undefined}
              onClick={() => setActiveIndex(index)}
            >
              <Image
                src={photo.src}
                alt=""
                fill
                sizes="96px"
                loading="eager"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
