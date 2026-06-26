import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

const SLIDES = [
  {
    image: "/images/hero-1.jpg",
    title: "THE CORE",
    subtitle: "PERFORMANCE MEETS THE PAVEMENT",
  },
  {
    image: "/images/hero-3.jpg",
    title: "AERO-X",
    subtitle: "LIGHTWEIGHT KINETIC ENERGY",
  },
  {
    image: "/images/hero-4.jpg",
    title: "NIGHT RUN",
    subtitle: "OWN THE CITY STREETS",
  },
];

export default function ImageSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 40 });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi, setSelectedIndex]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  // Auto-play basic implementation
  useEffect(() => {
    if (!emblaApi) return;
    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [emblaApi]);

  return (
    <div className="relative w-full h-[100dvh] bg-black overflow-hidden group">
      <div className="overflow-hidden h-full" ref={emblaRef}>
        <div className="flex h-full touch-pan-y">
          {SLIDES.map((slide, index) => (
            <div
              className="relative flex-[0_0_100%] min-w-0 h-full"
              key={index}
            >
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000"
                style={{ backgroundImage: `url(${slide.image})` }}
              />
              {/* Gradient Overlay for Text Readability */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/80" />
              
              {/* Text Content */}
              <div className="absolute inset-0 flex flex-col justify-end pb-32 px-6 md:px-12 lg:px-24">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <p className="text-white/50 font-medium text-xs tracking-[0.35em] uppercase mb-1">
                    every step ahead
                  </p>
                  <h2 className="text-accent font-display text-sm md:text-base tracking-[0.2em] font-bold mb-2">
                    {slide.subtitle}
                  </h2>
                  <h1 className="text-white font-display text-5xl md:text-7xl lg:text-9xl font-extrabold uppercase leading-none tracking-tighter">
                    {slide.title}
                  </h1>
                </motion.div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="absolute bottom-12 right-6 md:right-12 flex gap-4">
        <button
          onClick={scrollPrev}
          className="w-12 h-12 flex items-center justify-center border border-white/20 bg-black/20 backdrop-blur-sm text-white hover:bg-white hover:text-black transition-colors"
          data-testid="button-slider-prev"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={scrollNext}
          className="w-12 h-12 flex items-center justify-center border border-white/20 bg-black/20 backdrop-blur-sm text-white hover:bg-white hover:text-black transition-colors"
          data-testid="button-slider-next"
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Dot Navigation */}
      <div className="absolute bottom-14 left-6 md:left-12 flex gap-2 items-center">
        {SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => emblaApi?.scrollTo(index)}
            className={`transition-all duration-300 rounded-full ${
              index === selectedIndex
                ? "w-6 h-2 bg-accent"
                : "w-2 h-2 bg-white/40 hover:bg-white/70"
            }`}
            data-testid={`button-slider-dot-${index}`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Progress Line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10">
        <div 
          className="h-full bg-accent transition-all duration-300 ease-out"
          style={{ width: `${((selectedIndex + 1) / SLIDES.length) * 100}%` }}
        />
      </div>
    </div>
  );
}