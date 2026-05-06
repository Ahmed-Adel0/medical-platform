'use client'

import { motion, useMotionValue, useTransform } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import { useTranslations } from 'next-intl'

function CTA() {
    const t = useTranslations('hero')

    const x = useMotionValue(0)
    const y = useMotionValue(0)

    const rotateX = useTransform(y, [-50, 50], [10, -10])
    const rotateY = useTransform(x, [-50, 50], [-10, 10])

    const handleMouseMove = (e: React.MouseEvent) => {
        const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect()

        const xPos = e.clientX - rect.left - rect.width / 2
        const yPos = e.clientY - rect.top - rect.height / 2

        x.set(xPos)
        y.set(yPos)
    }

    const handleMouseLeave = () => {
        x.set(0)
        y.set(0)
    }

    return (
        <motion.div
            style={{
                rotateX,
                rotateY,
                transformPerspective: 800,
                transformStyle: 'preserve-3d'
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="inline-block"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: 0.5,
                ease: 'easeOut',
                delay: 0.4
            }}
        >
            <Button
                size='lg'
                className='group rounded-2xl px-6 py-6 text-base font-semibold shadow-lg transition-all hover:scale-[1.03] hover:shadow-xl'
            >
                {t('button')}

                <ArrowRight className='transition-transform duration-300 group-hover:translate-x-1' />
            </Button>
        </motion.div>
    )
}

export default CTA