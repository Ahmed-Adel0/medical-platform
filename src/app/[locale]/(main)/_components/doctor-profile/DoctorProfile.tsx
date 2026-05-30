'use client';
import SectionHeader from '@/components/shared/section-header';
import { useTranslations } from 'next-intl';
import { data } from '../../../../../../public/data/data';
import { Link } from '@/i18n/navigation';
import Image from 'next/image';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const scrollToSection = () => {
  const el = document.getElementById('booking');
  el?.scrollIntoView({ behavior: 'smooth' });
};

const HOME_TEAM_PREVIEW_COUNT = 3;

export default function DoctorProfile() {
  const t = useTranslations('doctor');
  const { members } = data.doctor;
  const previewMembers = members.slice(0, HOME_TEAM_PREVIEW_COUNT);

  return (
    <section
      id="team"
      className="from-background via-muted/20 to-background relative w-full scroll-mt-24 overflow-hidden bg-gradient-to-br py-20 md:py-24"
    >
      {/* Background blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="bg-primary/8 absolute start-[-10%] top-[-10%] h-[40%] w-[40%] rounded-full blur-[100px]" />
        <div className="bg-secondary-foreground/15 absolute end-[-10%] bottom-[-10%] h-[40%] w-[40%] rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 container mx-auto px-4 xl:px-20">
        {/* Section header */}
        <SectionHeader
          badge={t('section-badge')}
          title={t('section-title')}
          subtitle={t('section-subtitle')}
          theme="light"
          className="mb-12"
        />

        {/* Grid: Team Members */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {previewMembers.map((member, index) => (
            <Link
              key={member.id}
              href={`/doctors/${member.id}`}
              className="block"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-card border-border relative h-full cursor-pointer overflow-hidden rounded-2xl border shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="bg-muted relative aspect-square w-full overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="space-y-2 p-6 text-center">
                  <h3 className="text-foreground text-xl font-bold">
                    {member.name}
                  </h3>
                  <p className="text-primary font-medium">{member.specialty}</p>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <Button
            asChild
            className="from-primary to-primary/80 shadow-primary/30 animate-cta-pulse rounded-full bg-gradient-to-r px-8 py-6 text-base font-bold shadow-lg hover:opacity-90"
          >
            <Link href="/about#team" className="group">
              {t('view-team')}
              <ArrowRight className="h-5 w-5 rotate-180 transition-transform duration-200 group-hover:translate-x-1 rtl:rotate-0" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
