import { getTranslations } from 'next-intl/server';
import { SERVICES } from '@/lib/constants/services.constant';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';

export default async function ServicesGrid() {
  const t = await getTranslations('services');

  return (
    <section className="relative py-24 bg-slate-50 overflow-hidden">
      {/* Decorative background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 start-0 w-96 h-96 bg-blue-100 rounded-full blur-[120px] opacity-40" />
        <div className="absolute bottom-10 end-0 w-96 h-96 bg-cyan-100 rounded-full blur-[120px] opacity-40" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase text-[#0449d2] bg-blue-50 border border-blue-100 mb-5">
            {t('section-badge')}
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6 leading-tight">
            {t('section-title')}
          </h1>
          <p className="text-xl text-slate-500 leading-relaxed">
            {t('section-subtitle')}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map(async (service, index) => {
            const tItems = await getTranslations('services.items');
            const tDoctor = await getTranslations('doctor');
            const Icon = service.icon;

            return (
              <div
                key={service.id}
                className="group bg-white rounded-[2rem] border border-slate-100 overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 hover:-translate-y-2 flex flex-col"
              >
                {/* Card top colored band */}
                <div className="h-1.5 bg-gradient-to-r from-[#0449d2] to-[#71eaff]" />

                <div className="p-8 flex flex-col flex-1">
                  {/* Number + Icon row */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-100 flex items-center justify-center text-[#0449d2] group-hover:from-[#0449d2] group-hover:to-[#71eaff] group-hover:text-white group-hover:border-transparent transition-all duration-500 shadow-sm">
                      <Icon size={26} />
                    </div>
                    <span className="text-6xl font-black text-slate-50 group-hover:text-blue-50 leading-none transition-colors select-none">
                      0{index + 1}
                    </span>
                  </div>

                  {/* Text */}
                  <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-[#0449d2] transition-colors">
                    {tItems(`${service.id}.title`)}
                  </h3>
                  <p className="text-slate-500 leading-relaxed mb-8 flex-1">
                    {tItems(`${service.id}.description`)}
                  </p>

                  {/* Divider */}
                  <div className="border-t border-slate-100 pt-6 mt-auto">
                    {/* Feature bullets */}
                    <ul className="space-y-2 mb-6">
                      <li className="flex items-center text-sm text-slate-600">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-400 me-2 flex-shrink-0" />
                        {t('feature-1')}
                      </li>
                      <li className="flex items-center text-sm text-slate-600">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-400 me-2 flex-shrink-0" />
                        {t('feature-2')}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
