"use client";

import { Link } from "@/i18n/navigation";
import { motion, useMotionValue, useSpring, useTransform, Variants } from "framer-motion";

interface Props {
    primary: string;
    secondary: string;
}

const ctaVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 }
    }
};

export default function HeroCTA({ primary, secondary }: Props) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
    const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

    const rotateX = useTransform(mouseY, [-100, 100], [15, -15]);
    const rotateY = useTransform(mouseX, [-100, 100], [-15, 15]);

    return (
        <motion.div
            variants={ctaVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto items-center lg:items-start"
            style={{ perspective: 1000 }}
        >
            <Link href="#" className="w-full sm:w-auto">
                <motion.button
                    onMouseMove={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        x.set(e.clientX - rect.left - rect.width / 2);
                        y.set(e.clientY - rect.top - rect.height / 2);
                    }}
                    onMouseLeave={() => {
                        x.set(0);
                        y.set(0);
                    }}
                    style={{ rotateX, rotateY }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full sm:w-auto px-6 sm:px-20 py-3 sm:py-4 text-sm sm:text-base bg-gradient-to-tl from-[#0449d2] to-[#71eaff] text-white rounded font-bold shadow-2xl shadow-sidebar-primary/20 transition-colors"
                >
                    {primary}
                </motion.button>
            </Link>

            <Link href='/services' className="w-full sm:w-auto">
                <motion.button
                    style={{ rotateX, rotateY }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full sm:w-auto px-6 sm:px-20 py-3 sm:py-4 text-sm sm:text-base hover:scale-102 transition-all duration-300 bg-transparent text-white border-2 border-white rounded font-bold transition-all"
                >
                    {secondary}
                </motion.button>
            </Link>
        </motion.div>
    );
}
