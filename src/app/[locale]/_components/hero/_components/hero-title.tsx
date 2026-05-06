'use client'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'

function HeroTitle() {
    const t = useTranslations('hero')

    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: 0.6,
                ease: 'easeOut'
            }}
            className='text-start'
        >
            <span className='text-primary font-medium'>
                {t("title")}
            </span>

            <h1 className='text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight'>
                {t("name")}
            </h1>

            <p className='text-muted-foreground text-base sm:text-lg max-w-xl'>
                {t("description")}
            </p>
        </motion.div>
    )
}

export default HeroTitle