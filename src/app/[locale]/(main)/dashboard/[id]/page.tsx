import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageHeader from '@/components/shared/page-header';
import PageContent from '@/components/shared/page-content';
import { ScrollReveal } from '@/components/shared/scroll-reveal';
import { createClient } from '@/lib/api/server';
import DoctorAvatar from '../../_components/doctor-profile/_components/doctor-avatar';
import DoctorBio from '../../_components/doctor-profile/_components/doctor-bio';
import DoctorEducation from '../../_components/doctor-profile/_components/doctor-education';
import DoctorCertifications from '../../_components/doctor-profile/_components/doctor-certifications';
import { Stethoscope, Award, GraduationCap, CalendarDays } from 'lucide-react';
import { Link } from '@/i18n/navigation';

type Props = {
    params: Promise<{
        id: string;
        locale: string;
    }>;
};

async function getDoctorById(id: string) {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from('profiles')
        .select(
            `
      id,
      full_name,
      img_url,
      username,
      email,
      created_at,
      doctors (
        specialty,
        specialties,
        experience_years,
        license_number,
        bio,
        qualifications,
        avatar_url,
        department_id,
        departments ( name )
      ),
      doctor_certificates ( url )
    `,
        )
        .eq('id', id)
        .eq('role', 'DOCTOR')
        .single();

    if (error || !data) return null;
    return data;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { id } = await params;
    const doctor = await getDoctorById(id);

    if (!doctor) return { title: 'طبيب' };

    const name = (doctor.full_name || doctor.username) ?? 'طبيب';
    const specialty = (doctor.doctors as any)?.specialty || '';

    return {
        title: name,
        description: specialty,
        openGraph: {
            title: name,
            description: specialty,
            images: doctor.img_url ? [doctor.img_url] : [],
        },
    };
}

export default async function DoctorProfilePage({ params }: Props) {
    const { id } = await params;
    const t = await getTranslations('doctor');
    const doctor = await getDoctorById(id);

    if (!doctor) notFound();

    const profile = doctor.doctors as any;
    const name = (doctor.full_name || doctor.username) ?? '';
    const specialty = profile?.specialty || profile?.specialties?.[0] || '';
    const bio = profile?.bio || '';
    const licenseNumber = profile?.license_number || '';
    const experienceYears = profile?.experience_years || 0;
    const qualifications = profile?.qualifications || '';
    const certUrls: string[] = (doctor.doctor_certificates as any[])?.map((c: any) => c.url) ?? [];
    const departmentName = profile?.departments?.name || '';
    const avatarUrl = doctor.img_url || profile?.avatar_url || null;
    const allSpecialties: string[] = profile?.specialties || (specialty ? [specialty] : []);

    return (
        <main className="min-h-screen bg-gradient-to-b from-muted/30 via-background to-background pb-16">
            <PageHeader title={name} subtitle={specialty} />

            <PageContent className="py-8 md:py-10">
                <ScrollReveal delay={0.1}>
                    <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12">
                        {/* Left: Avatar + quick info */}
                        <div className="flex flex-col items-center lg:sticky lg:top-28 lg:items-start gap-6">
                            <DoctorAvatar image={avatarUrl ?? '/assets/images/doctor.png'} name={name} />

                            {/* Department badge */}
                            {departmentName && (
                                <div className="flex items-center gap-2 rounded-xl border border-primary/20 bg-primary/5 px-4 py-2.5 text-sm font-medium text-primary">
                                    <Stethoscope size={15} />
                                    {departmentName}
                                </div>
                            )}

                            {/* Specialties */}
                            {allSpecialties.length > 0 && (
                                <div className="flex flex-wrap gap-2">
                                    {allSpecialties.map((s: string) => (
                                        <span
                                            key={s}
                                            className="rounded-full border border-border bg-secondary/30 px-3 py-1 text-xs font-medium text-foreground"
                                        >
                                            {s}
                                        </span>
                                    ))}
                                </div>
                            )}

                            {/* Book CTA */}
                            <Link
                                href="/booking"
                                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-md transition-all hover:bg-primary/90 hover:shadow-lg lg:w-auto"
                            >
                                <CalendarDays size={16} />
                                احجز موعداً
                            </Link>
                        </div>

                        {/* Right: Bio + Education + Certs */}
                        <div className="flex flex-col gap-8 rounded-3xl border border-border/60 bg-card p-6 shadow-sm sm:p-8 lg:gap-10 lg:p-10">
                            <DoctorBio
                                name={name}
                                specialty={specialty}
                                bio={bio}
                                licenseNumber={licenseNumber}
                                yearsOfExperience={experienceYears}
                                licenseLabel={t('license')}
                                experienceLabel={t('experience')}
                            />

                            {/* Qualifications */}
                            {qualifications && (
                                <>
                                    <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />
                                    <div>
                                        <h3 className="mb-4 flex items-center gap-2 text-base font-bold text-foreground">
                                            <GraduationCap size={18} className="text-primary" />
                                            المؤهلات الأكاديمية
                                        </h3>
                                        <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                                            {qualifications}
                                        </p>
                                    </div>
                                </>
                            )}

                            {/* Certifications */}
                            {certUrls.length > 0 && (
                                <>
                                    <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />
                                    <DoctorCertifications
                                        certifications={certUrls}
                                        title={t('certifications-title')}
                                    />
                                </>
                            )}

                            {/* Education placeholder if no qualifications */}
                            {!qualifications && certUrls.length === 0 && (
                                <>
                                    <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />
                                    <div className="flex flex-col items-center gap-2 py-8 text-center text-muted-foreground">
                                        <Award size={32} className="text-muted-foreground/30" />
                                        <p className="text-sm">لا توجد معلومات إضافية متاحة حالياً.</p>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </ScrollReveal>
            </PageContent>
        </main>
    );
}