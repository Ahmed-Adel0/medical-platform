'use client'

import { motion, Variants } from 'framer-motion'
import { useTranslations } from 'next-intl'

const container: Variants = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.1
        }
    }
}

const item: Variants = {
    hidden: { opacity: 0, y: 18, filter: 'blur(6px)' },
    show: {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transition: {
            duration: 0.7,
            ease: 'easeInOut'
        }
    }
}

function HeroTitle() {
    const t = useTranslations('hero')

    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className='text-start space-y-2'
        >
            <motion.span variants={item} className='text-primary font-medium block'>
                {t('title')}
            </motion.span>

            <motion.h1 variants={item} className='text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight'>
                {t('name')}
            </motion.h1>

            <motion.p variants={item} className='text-muted-foreground text-base sm:text-lg max-w-xl'>
                {t('description')}
            </motion.p>
        </motion.div>
    )
}

export default HeroTitle