import Image from 'next/image'

function Cover() {
    return (
        <div className='w-full h-full p-10 px-30'>

            <div className='relative w-full h-full overflow-hidden rounded-3xl'>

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

        </div>
    )
}

export default Cover