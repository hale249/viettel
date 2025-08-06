"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { FeaturedOffer } from "@/lib/api";

interface FeaturedOffersProps {
  offers: FeaturedOffer[];
}

interface ImageErrors {
  [key: number]: boolean;
}

const FeaturedOffers: React.FC<FeaturedOffersProps> = ({ offers }) => {
  const [imageErrors, setImageErrors] = useState<ImageErrors>({});

  const handleImageError = (offerId: number): void => {
    setImageErrors((prev: ImageErrors) => ({
      ...prev,
      [offerId]: true,
    }));
  };

  const OfferCard: React.FC<{ offer: FeaturedOffer }> = ({ offer }) => {
    const hasImageError = imageErrors[offer.id];
    const aspectRatio = "aspect-[16/9]";

    return (
      <Link href={offer.link || "#"}>
        <div
          className={`group relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer ${
            offer.color ? `bg-gradient-to-br ${offer.color}` : "bg-white"
          }`}
        >
          <div className={`relative ${aspectRatio} overflow-hidden`}>
            {!hasImageError && (
              <Image
                src={offer.image}
                alt={offer.alt}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-110"
                onError={() => handleImageError(offer.id)}
                sizes="(max-width: 768px) 100vw, 50vw"
                priority={offer.id <= 2}
              />
            )}
          </div>
          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-all duration-300"></div>
          <div className="absolute inset-0 flex flex-col justify-end p-4 text-white z-10">
            <h3 className="text-lg font-bold">{offer.title}</h3>
            <p className="text-sm">{offer.subtitle}</p>
          </div>
        </div>
      </Link>
    );
  };

  return (
    <div className="bg-gray-50 py-8 md:py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-2 lg:grid-cols-2">
          {offers.map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturedOffers;
