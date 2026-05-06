'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'

function Cover() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className='w-full h-full p-10 px-30'
        >
            <div className='relative w-full h-full overflow-hidden rounded-3xl shadow-2xl'>
                <Image
                    src='https://images.unsplash.com/photo-1712215544003-af10130f8eb3?q=80&w=687&auto=format&fit=crop'
                    alt='Doctor Cover'
                    fill
                    priority
                    className='object-cover object-top'
                />

                {/* overlay */}
                <div className='absolute inset-0 bg-black/25' />
            </div>
        </motion.div>
    )
}

export default Cover