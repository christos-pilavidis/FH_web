'use client';

import { ImageProps } from '@/src/common-types';
import { cn } from '@/src/utils/shadcn';
import Image from 'next/image';
import { ClassValue } from 'clsx';
import { useState } from 'react';

export interface TeamCardProps {
  slug: string;
  image: Omit<ImageProps, 'width' | 'height'>;
  name: string;
  about: string;
  contentWrapperClassName?: ClassValue;
  onPlayDemo?: () => void;
  gameId?: number;
}

export function TeamCard({ image, name, about, onPlayDemo }: TeamCardProps) {
  const [tapped, setTapped] = useState(false);

  const handleTouch = () => {
    if (!tapped) {
      setTapped(true);
    } else {
      onPlayDemo?.();
      setTapped(false);
    }
  };

  return (
    <div
      className="group flex flex-col items-center"
      onBlur={() => setTapped(false)}
    >
      <div
        className="relative z-1 overflow-hidden rounded-5 w-full cursor-pointer"
        onClick={onPlayDemo}
        onTouchEnd={(e) => {
          e.preventDefault();
          handleTouch();
        }}
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={550}
          height={620}
          sizes="(min-width:768px) 50vw, (min-width:1024px) 33vw, 100vw"
          className="object-cover transition-transform duration-500 [transform:scale(1.05)] group-hover:[transform:scale(1)]"
        />

        {/* Desktop hover overlay */}
        <div className={cn(
          'absolute inset-0 items-center justify-center bg-black/50 z-10',
          'hidden md:flex',
          'opacity-0 group-hover:opacity-100 transition-opacity duration-300'
        )}>
          <button className={cn(
            'px-6 py-3 font-bold tracking-widest uppercase text-sm text-white',
            'bg-primary rounded-md',
            'hover:bg-primary/80 transition-colors duration-200',
            'whitespace-nowrap'
          )}>
            Play Demo
          </button>
        </div>

        {/* Mobile tap overlay */}
        <div className={cn(
          'absolute inset-0 flex items-center justify-center bg-black/50 z-10 transition-opacity duration-300 md:hidden',
          tapped ? 'opacity-100' : 'opacity-0'
        )}>
          <button
            className={cn(
              'px-6 py-3 font-bold tracking-widest uppercase text-sm text-white',
              'bg-primary rounded-md',
              'whitespace-nowrap'
            )}
            onTouchEnd={(e) => {
              e.stopPropagation();
              onPlayDemo?.();
              setTapped(false);
            }}
          >
            Play Demo
          </button>
        </div>
      </div>

      <div className="mt-4 text-center">
        <h3 className="h3 text-accent-900 dark:text-white">{name}</h3>
        <p>{about}</p>
      </div>
    </div>
  );
}