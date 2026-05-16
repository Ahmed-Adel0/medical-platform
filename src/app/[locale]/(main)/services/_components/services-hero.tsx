import { getTranslations } from 'next-intl/server';

export default async function ServicesHero() {
  const t = await getTranslations('services');

  return (
    <section className="relative py-24 bg-gradient-to-br from-primary via-[#0260913d] to-background overflow-hidden">
      {/* Gradient orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 start-0 w-[500px] h-[500px] bg-primary rounded-full blur-[160px] opacity-20 -translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 end-0 w-[400px] h-[400px] bg-[#0ea5e9] rounded-full blur-[160px] opacity-10 translate-x-1/3 translate-y-1/3" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="container mx-auto px-4 relative z-10 text-center">
        {/* Badge */}
        <span className="inline-block px-5 py-2 rounded-full text-xs font-bold tracking-widest uppercase text-primary-foreground bg-white/15 border border-white/20 mb-8 backdrop-blur-sm">
          {t('section-badge')}
        </span>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight max-w-4xl mx-auto drop-shadow-sm">
          {t('page-title')}
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-white/75 max-w-2xl mx-auto leading-relaxed">
          {t('page-subtitle')}
        </p>

        {/* Divider */}
        <div className="mt-12 mx-auto w-20 h-1 rounded-full bg-white/40" />
      </div>
    </section>
  );
}
