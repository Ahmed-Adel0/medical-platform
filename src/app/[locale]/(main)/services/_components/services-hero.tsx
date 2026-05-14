import { getTranslations } from 'next-intl/server';

export default async function ServicesHero() {
  const t = await getTranslations('services');

  return (
    <section className="relative py-24 bg-slate-900 overflow-hidden">
      {/* Gradient orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 start-0 w-[500px] h-[500px] bg-[#0449d2] rounded-full blur-[160px] opacity-15 -translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 end-0 w-[400px] h-[400px] bg-[#71eaff] rounded-full blur-[160px] opacity-10 translate-x-1/3 translate-y-1/3" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="container mx-auto px-4 relative z-10 text-center">
        {/* Badge */}
        <span className="inline-block px-5 py-2 rounded-full text-xs font-bold tracking-widest uppercase text-[#71eaff] bg-white/5 border border-white/10 mb-8">
          {t('section-badge')}
        </span>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight max-w-4xl mx-auto">
          {t('page-title')}
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          {t('page-subtitle')}
        </p>

        {/* Divider */}
        <div className="mt-12 mx-auto w-20 h-1 rounded-full bg-gradient-to-r from-[#0449d2] to-[#71eaff]" />
      </div>
    </section>
  );
}
