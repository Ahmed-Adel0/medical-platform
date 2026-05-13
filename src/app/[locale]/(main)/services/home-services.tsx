import { getTranslations } from 'next-intl/server';
import { SERVICES } from '@/lib/constants/services.constant';
import { Link } from '@/i18n/navigation';

export default async function HomeServices() {
  const t = await getTranslations('services');

  return (
    <section className="relative py-24 overflow-hidden bg-white">
      {/* Subtle background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 start-1/4 w-80 h-80 bg-blue-50 rounded-full blur-[100px] opacity-60" />
        <div className="absolute bottom-0 end-1/4 w-64 h-64 bg-cyan-50 rounded-full blur-[100px] opacity-60" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase text-[#0449d2] bg-blue-50 border border-blue-100 mb-5">
            {t('section-badge')}
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-5 leading-tight">
            {t('section-title')}
          </h2>
          <p className="text-lg text-slate-500 leading-relaxed">
            {t('section-subtitle')}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map(async (service) => {
            const tItems = await getTranslations('services.items');
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="group relative bg-slate-50 hover:bg-white rounded-3xl p-8 border border-slate-100 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-500/8 transition-all duration-400 cursor-pointer"
              >
                {/* Top gradient line on hover */}
                <div className="absolute top-0 start-0 end-0 h-1 bg-gradient-to-r from-[#0449d2] to-[#71eaff] rounded-t-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-center justify-center text-slate-500 mb-6 group-hover:border-blue-200 group-hover:text-[#0449d2] group-hover:shadow-md group-hover:scale-105 transition-all duration-400">
                  <Icon size={26} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-[#0449d2] transition-colors">
                  {tItems(`${service.id}.title`)}
                </h3>
                <p className="text-slate-500 leading-relaxed text-sm">
                  {tItems(`${service.id}.description`)}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-10 py-3.5 rounded-full bg-gradient-to-r from-[#0449d2] to-[#71eaff] text-white font-bold shadow-lg shadow-blue-700/20 hover:opacity-90 transition-all text-sm"
          >
            {t('view-all')}
          </Link>
        </div>
      </div>
    </section>
  );
}
