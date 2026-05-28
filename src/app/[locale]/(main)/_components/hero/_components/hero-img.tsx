"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { CheckCircle, Star, Users } from "lucide-react";

export default function HeroImg({ src }: { src: string }) {
    return (
        <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.1, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="relative w-full max-w-[580px] mx-auto z-20 py-8 px-4"
        >
            {/* Ambient glow behind the card */}
            <div className="absolute inset-4 rounded-3xl bg-primary/30 blur-3xl opacity-60 pointer-events-none" />

            {/* Main image container */}
            <div className="relative w-full aspect-[16/11] rounded-3xl overflow-hidden shadow-2xl shadow-black/40 ring-1 ring-white/20 z-10">
                <Image
                    src={src}
                    alt="CMed Dental Center"
                    fill
                    priority
                    className="object-cover hover:scale-105 transition-transform duration-[2s] ease-out"
                    sizes="(max-width: 1024px) 90vw, 580px"
                />
                {/* Gradient overlay — subtle darkening at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                {/* Inner shine at top */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/8 to-transparent rounded-3xl" />
            </div>

            {/* ── Floating card — top-right: Total Patients ── */}
            <motion.div
                initial={{ opacity: 0, y: -16, scale: 0.85 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.55, ease: "easeOut" }}
                className="absolute top-2 -right-2 sm:top-2 sm:-right-4 z-30
                           bg-white/15 backdrop-blur-2xl border border-white/30
                           rounded-2xl px-4 py-3 shadow-xl"
            >
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center shrink-0 shadow-lg">
                        <Users className="h-5 w-5 text-white" />
                    </div>
                    <div>
                        <p className="text-white font-extrabold text-xl leading-none">+4500</p>
                        <p className="text-white/70 text-xs font-medium mt-1">مريض راضٍ</p>
                    </div>
                </div>
            </motion.div>

            {/* ── Floating card — bottom-left: Star Rating ── */}
            <motion.div
                initial={{ opacity: 0, y: 16, scale: 0.85 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.75, ease: "easeOut" }}
                className="absolute bottom-2 -left-2 sm:bottom-2 sm:-left-4 z-30
                           bg-white/15 backdrop-blur-2xl border border-white/30
                           rounded-2xl px-4 py-3 shadow-xl"
            >
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-accent flex items-center justify-center shrink-0 shadow-lg">
                        <Star className="h-5 w-5 text-foreground fill-foreground" />
                    </div>
                    <div>
                        <div className="flex items-center gap-0.5 mb-1">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <Star key={i} className="h-3 w-3 text-accent fill-accent" />
                            ))}
                        </div>
                        <p className="text-white/70 text-xs font-medium">4.9 · تقييم المرضى</p>
                    </div>
                </div>
            </motion.div>

            {/* ── Floating badge — bottom-right: Certified ── */}
            <motion.div
                initial={{ opacity: 0, x: 16, scale: 0.85 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.95, ease: "easeOut" }}
                className="absolute bottom-14 -right-2 sm:bottom-14 sm:-right-4 z-30
                           bg-white/15 backdrop-blur-2xl border border-white/30
                           rounded-2xl px-4 py-3 shadow-xl"
            >
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-emerald-500 flex items-center justify-center shrink-0 shadow-lg">
                        <CheckCircle className="h-5 w-5 text-white" />
                    </div>
                    <div>
                        <p className="text-white font-bold text-sm leading-none">معتمد طبياً</p>
                        <p className="text-white/70 text-xs font-medium mt-1">15+ سنة خبرة</p>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}
