'use client';

import React from 'react';
import Image from 'next/image';

interface AvatarProps {
  imgUrl?: string | null;
  name?: string | null;
  size?: number;
  role?: string;
  className?: string;
}

export default function Avatar({
  imgUrl,
  name,
  size = 40,
  role,
  className = '',
}: AvatarProps) {
  const initial = name ? name.slice(0, 2).toUpperCase() : 'US';

  return (
    <div
      className={`relative flex items-center justify-center rounded-full overflow-hidden bg-slate-800 text-slate-200 font-bold shrink-0 ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.35 }}
    >
      {imgUrl ? (
        <Image
          src={imgUrl}
          alt={name || 'Avatar'}
          fill
          className="object-cover"
        />
      ) : (
        <span>{initial}</span>
      )}
    </div>
  );
}
