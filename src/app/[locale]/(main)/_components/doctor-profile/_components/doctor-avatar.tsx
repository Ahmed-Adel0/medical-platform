import Image from 'next/image';

interface DoctorAvatarProps {
  image: string;
  name: string;
}

export default function DoctorAvatar({ image, name }: DoctorAvatarProps) {
  return (
    <div className='flex justify-center w-full'>  
      <div className="relative mx-auto lg:mx-0 w-56 h-56 sm:w-64 sm:h-64">
        {/* Glow ring */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/40 to-secondary/30 blur-2xl scale-110" />
        {/* Avatar circle */}
        <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/20 shadow-2xl">
          <Image
            src={image}
            alt={name}
            fill
            sizes="(max-width: 640px) 224px, 256px"
            className="object-cover object-top"
            priority
          />
        </div>
        {/* Verified badge */}
        <div className="absolute -bottom-2 -end-2 bg-gradient-to-br from-primary to-secondary rounded-full p-2.5 shadow-lg">
          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
