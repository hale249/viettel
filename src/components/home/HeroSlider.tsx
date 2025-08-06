'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import type { Slide } from '@/lib/api';

const HeroSlider = ({ slides }: { slides: Slide[] }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, slides.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleMouseEnter = () => setIsAutoPlaying(false);
  const handleMouseLeave = () => setIsAutoPlaying(true);

  return (
    <div
      className="relative w-full h-80 sm:h-96 md:h-[400px] lg:h-[500px] overflow-hidden rounded-xl md:rounded-2xl"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Background Image from API */}
      <Image
        src={slides[currentSlide]?.backgroundImage || ""}
        alt={slides[currentSlide]?.title || ""}
        fill
        sizes="100vw"
        className="object-cover"
        priority
      />

      {/* Overlay background effect */}
      <div className="absolute inset-0 bg-black/40 z-0"></div>

      {/* Slide content */}
      <div className="relative z-10 w-full h-full px-4 sm:px-6 md:px-8 lg:px-16 flex items-center justify-between">
        {/* Left content */}
        <div className="flex-1 text-white">
          <div className="flex gap-3 mb-4">
            <span className="bg-pink-500 text-white px-4 py-1 rounded-full text-xs font-semibold shadow">GIẢM NGAY</span>
            <span className="bg-red-500 text-white px-4 py-1 rounded-full text-xs font-semibold shadow">QUÀ TẶNG</span>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <div className="text-6xl font-bold text-yellow-300 drop-shadow">{slides[currentSlide]?.discount}</div>
            <div className="text-4xl font-bold">+</div>
            <div className="text-5xl font-bold text-yellow-300 drop-shadow">{slides[currentSlide]?.gift}</div>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold leading-tight mb-2">
            {slides[currentSlide]?.title}
          </h2>
          <p className="text-white/90 text-base mb-4">{slides[currentSlide]?.subtitle}</p>

          <a
            href={slides[currentSlide]?.link}
            className="inline-block bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900 px-6 py-3 rounded-lg font-semibold hover:from-yellow-300 hover:to-orange-300 transition"
          >
            {slides[currentSlide]?.ctaText}
          </a>
        </div>

        {/* Placeholder (desktop only) */}
        <div className="hidden lg:flex flex-1 justify-center items-center">
          <div className="w-64 h-48 bg-white/20 rounded-2xl backdrop-blur-sm shadow-xl flex items-center justify-center text-white/60 text-sm">
            Placeholder Image
          </div>
        </div>
      </div>

      {/* Navigation arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 p-2 rounded-full backdrop-blur-md"
      >
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 p-2 rounded-full backdrop-blur-md"
      >
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-4 left-6 z-20 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide ? "bg-white" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
