"use client";

import { motion, Variants } from "framer-motion";
import { Link } from "@/i18n/navigation";
import { ArrowLeft, CalendarCheck, ChevronDown, ShieldCheck, Star, Users } from "lucide-react";

interface Props {
    badge: string;
    title: string;
    description: string;
    primary: string;
    secondary: string;
}

/* ── Animation Variants ───────────────────────────────────────────── */
const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.13, delayChildren: 0.2 } },
};

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 32, filter: "blur(8px)" },
    visible: {
        opacity: 1, y: 0, filter: "blur(0px)",
        transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
    },
};

const fadeIn: Variants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
        opacity: 1, scale: 1,
        transition: { duration: 0.6, ease: "easeOut" },
    },
};

/* ── Stat pill ────────────────────────────────────────────────────── */
function StatPill({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
    return (
        <motion.div
            variants={fadeIn}
            className="flex items-center gap-2.5 bg-white/10 backdrop-blur-md
                       border border-white/20 rounded-full px-5 py-2.5
                       shadow-lg hover:bg-white/15 transition-colors duration-300"
        >
            <span className="text-accent">{icon}</span>
            <span className="text-white font-extrabold text-sm">{value}</span>
            <span className="text-white/60 text-sm">{label}</span>
        </motion.div>
    );
}

/* ── Main Component ───────────────────────────────────────────────── */
export default function HeroContent({ title, description, primary, secondary }: Props) {
    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center max-w-4xl mx-auto gap-7"
        >
           

            {/* 2. Main heading */}
            <motion.h1
                variants={fadeUp}
                className="text-4xl mt-12 sm:text-5xl md:text-6xl lg:text-7xl
                           font-black text-white tracking-tight leading-[1.08]
                           [text-shadow:0_4px_32px_rgba(0,0,0,0.5)]"
            >
                {title}
            </motion.h1>

            {/* 3. Divider line with icon */}
            <motion.div variants={fadeUp} className="flex items-center gap-4 w-full justify-center">
                <div className="h-px w-24 bg-gradient-to-l from-accent/70 to-transparent" />
                <Star className="h-5 w-5 text-accent fill-accent" />
                <Star className="h-3 w-3 text-accent/60 fill-accent/60" />
                <Star className="h-5 w-5 text-accent fill-accent" />
                <div className="h-px w-24 bg-gradient-to-r from-accent/70 to-transparent" />
            </motion.div>

            {/* 4. Description */}
            <motion.p
                variants={fadeUp}
                className="text-base sm:text-lg md:text-xl text-white/80
                           leading-relaxed max-w-2xl font-medium
                           [text-shadow:0_2px_12px_rgba(0,0,0,0.4)]"
            >
                {description}
            </motion.p>

            {/* 5. CTAs */}
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center gap-4 mt-2">
                <Link href="/booking">
                    <motion.button
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.97 }}
                        className="group flex items-center gap-2.5
                                   bg-gradient-to-r from-brand-primary to-brand-secondary
                                   text-white font-bold text-base
                                   px-9 py-4 rounded-full
                                   shadow-lg shadow-brand-primary/30
                                   hover:opacity-90 hover:shadow-xl hover:shadow-brand-primary/40
                                   transition-all duration-300"
                    >
                        <CalendarCheck className="h-5 w-5" />
                        {primary}
                        <ArrowLeft className="h-4 w-4 rtl:rotate-180 -translate-x-1 group-hover:-translate-x-0 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                    </motion.button>
                </Link>

                <Link href="/services">
                    <motion.button
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.97 }}
                        className="flex items-center gap-2.5
                                   bg-white/10 backdrop-blur-md text-white font-bold text-base
                                   px-9 py-4 rounded-full
                                   border border-white/30
                                   hover:bg-white/20 hover:border-white/50
                                   shadow-[0_4px_24px_rgba(0,0,0,0.25)]
                                   transition-all duration-300"
                    >
                        {secondary}
                    </motion.button>
                </Link>
            </motion.div>

            {/* 7. Scroll indicator */}
            <motion.div
                variants={fadeIn}
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
                className="mt-6 flex flex-col items-center gap-1 text-white/40 hover:text-white/70 transition-colors cursor-pointer"
                onClick={() => window.scrollBy({ top: window.innerHeight * 0.85, behavior: "smooth" })}
            >
                <span className="text-xs tracking-widest uppercase font-medium">اكتشف المزيد</span>
                <ChevronDown className="h-5 w-5" />
            </motion.div>
        </motion.div>
    );
}
