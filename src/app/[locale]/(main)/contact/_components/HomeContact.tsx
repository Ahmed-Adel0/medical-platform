'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { getWhatsAppHref } from '@/lib/site-contact';
import SectionHeader from '@/components/shared/section-header';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function HomeContact() {
  const t = useTranslations('contactPage');
  const tCommon = useTranslations('common');

  const branches = [
    {
      key: 'branch1',
      name: t('branch1.name'),
      address: t('branch1.address'),
      phone: t('branch1.phone'),
      email: 'mansoura@medical.com',
      mapUrl:
        'https://maps.google.com/maps?q=31.0409,31.3785&hl=ar&z=15&output=embed',
    },
    {
      key: 'branch2',
      name: t('branch2.name'),
      address: t('branch2.address'),
      phone: t('branch2.phone'),
      email: 'damietta@medical.com',
      mapUrl:
        'https://maps.google.com/maps?q=31.4175,31.8144&hl=ar&z=15&output=embed',
    },
    {
      key: 'branch3',
      name: t('branch3.name'),
      address: t('branch3.address'),
      phone: t('branch3.phone'),
      email: 'mansoura2@medical.com',
      mapUrl:
        'https://maps.google.com/maps?q=31.0365,31.3698&hl=ar&z=15&output=embed',
    },
  ];

  const [activeBranch, setActiveBranch] = useState(branches[0]);

  return (
    <section className="bg-background w-full py-16 lg:py-20">
      <div className="container mx-auto px-4 xl:px-20">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Branches + Map */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            {/* Branch Tabs */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {branches.map((branch) => {
                const isActive = activeBranch.key === branch.key;
                return (
                  <button
                    key={branch.key}
                    onClick={() => setActiveBranch(branch)}
                    className={`flex flex-col justify-between rounded-2xl border p-4 text-start transition-all duration-300 ${
                      isActive
                        ? 'border-primary bg-primary/5 shadow-primary/5 shadow-md'
                        : 'border-border/60 bg-card/50 hover:border-primary/30 hover:bg-card'
                    }`}
                  >
                    <h3
                      className={`mb-1 text-sm font-bold ${isActive ? 'text-primary' : 'text-foreground'}`}
                    >
                      {branch.name}
                    </h3>
                    <p className="text-muted-foreground line-clamp-2 text-xs leading-relaxed">
                      {branch.address}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Details */}
            <div className="bg-card/60 border-border/50 grid grid-cols-1 gap-4 rounded-3xl border p-5 backdrop-blur-md sm:grid-cols-2">
              {[
                { icon: MapPin, label: 'العنوان', value: activeBranch.address },
                {
                  icon: Phone,
                  label: 'الهاتف',
                  value: activeBranch.phone,
                  href: getWhatsAppHref(tCommon('whatsappMessage')),
                },
                {
                  icon: Mail,
                  label: 'البريد الإلكتروني',
                  value: activeBranch.email,
                  href: `mailto:${activeBranch.email}`,
                },
                {
                  icon: Clock,
                  label: 'ساعات العمل',
                  value: 'السبت – الخميس: 8 ص – 9 م',
                },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-3">
                  <div className="bg-primary/10 text-primary shrink-0 rounded-xl p-2.5">
                    <Icon size={18} />
                  </div>
                  <div>
                    <h4 className="text-foreground mb-0.5 text-xs font-bold">
                      {label}
                    </h4>
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary text-sm transition-colors"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-muted-foreground text-sm">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Map */}
            <div className="border-border/50 bg-muted relative h-[280px] w-full overflow-hidden rounded-3xl border shadow-md">
              <iframe
                src={activeBranch.mapUrl}
                className="absolute inset-0 h-full w-full border-0"
                allowFullScreen={false}
                loading="lazy"
                title={activeBranch.name}
              />
            </div>
          </div>

          {/* Right: CTA */}
          <div className="border-border/50 bg-card flex flex-col gap-5 rounded-3xl border p-7 shadow-lg lg:col-span-5">
            <h3 className="text-xl font-bold">{t('formTitle')}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {t('formSubtitle')}
            </p>
            <Button
              asChild
              variant="default"
              size="lg"
              className="rounded-full px-8"
            >
              <a
                href="#booking"
                className="group inline-flex items-center gap-2"
              >
                {t('formCta')}
                <Send size={16} />
              </a>
            </Button>
            <div className="border-border/40 border-t pt-4">
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full rounded-full"
              ></Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
