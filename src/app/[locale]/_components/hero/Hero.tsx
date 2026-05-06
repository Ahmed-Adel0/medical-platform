
import HeroTitle from './_components/hero-title'
import CTA from './_components/hero-CTA'
import Cover from './_components/hero-img'

function Hero() {

    return (
        <main className='from-sidebar-primary via-background to-muted bg-linear-to-br w-full min-h-[calc(100vh-64.8px)] h-full lg:grid lg:grid-cols-2 flex flex-col'>
            <Cover />
            <div className='flex flex-col justify-center items-start gap-3'>
                <HeroTitle />
                <CTA />
            </div>
        </main>
    )
}

export default Hero
