"use client";
import Image from "next/image";

export default function HeroCover({ src }: { src: string }) {
    return (
        <>
            {/* The actual clinic photo — full cover */}
            <div className="absolute inset-0 z-0">
                <Image
                    src={src}
                    alt="CMed Dental Center"
                    fill
                    priority
                    className="object-cover object-center"
                    sizes="100vw"
                />
            </div>

            {/* Multi-layer gradient overlay for depth + readability */}
            <div className="absolute inset-0 z-[1] pointer-events-none">
                {/* Top fade for navbar breathing room */}
                <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/60 to-transparent" />

                {/* Main overlay — rich teal-to-dark to match brand */}
                <div className="absolute inset-0 bg-gradient-to-br from-black/75 via-[#0c2a35]/70 to-black/60" />

                {/* Bottom vignette */}
                <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black/80 to-transparent" />

                {/* Subtle teal colour wash */}
                <div className="absolute inset-0 mix-blend-color opacity-20 bg-primary" />
            </div>
        </>
    );
}
