'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useTranslations } from 'next-intl';
import { DoctorUser } from '@/lib/schema/users/user.schema';

interface Props {
    doctor: DoctorUser | null;
    onClose: () => void;
    onSave: (data: Partial<DoctorUser>) => void;
}

export function DoctorFormModal({ doctor, onClose, onSave }: Props) {
    // التعديل: استخدام حقول السكيما الجديدة
    const [fullName, setFullName] = useState(doctor?.fullName ?? '');
    const [username, setUsername] = useState(doctor?.username ?? '');
    const [specialties, setSpecialties] = useState(doctor?.doctorProfile?.specialties ? doctor.doctorProfile.specialties.join(', ') : '');
    const [license, setLicense] = useState(doctor?.doctorProfile?.licenseNumber ?? '');
    const [experience, setExperience] = useState(doctor?.doctorProfile?.experienceYears.toString() ?? '0');
    const [avatarUrl, setAvatarUrl] = useState<string>(doctor?.imgUrl ?? '');

    const t = useTranslations('dashboard.doctors');

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
            <div className="bg-card border-border w-full max-w-md rounded-xl border p-6 shadow-xl">
                <h2 className="text-foreground mb-5 text-lg font-semibold">
                    {doctor ? t('editDoctor') : t('addNewDoctor')}
                </h2>
                <div className="space-y-4">
                    {/* الاسم */}
                    <div>
                        <label className="text-muted-foreground mb-1.5 block text-xs font-medium">FullName</label>
                        <Input value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Dr. Name" />
                    </div>

                    {/* التخصصات (سلسلة نصية يتم تحويلها لمصفوفة عند الحفظ) */}
                    <div>
                        <label className="text-muted-foreground mb-1.5 block text-xs font-medium">Specialties (comma separated)</label>
                        <Input value={specialties} onChange={(e) => setSpecialties(e.target.value)} placeholder="e.g. Cardiology, Internal Medicine" />
                    </div>

                    {/* رقم الترخيص والخبرة */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-muted-foreground mb-1.5 block text-xs font-medium">License Number</label>
                            <Input value={license} onChange={(e) => setLicense(e.target.value)} />
                        </div>
                        <div>
                            <label className="text-muted-foreground mb-1.5 block text-xs font-medium">Experience (Years)</label>
                            <Input type="number" value={experience} onChange={(e) => setExperience(e.target.value)} />
                        </div>
                    </div>
                </div>

                {/* الأزرار */}
                <div className="mt-6 flex items-center gap-3">
                    <button onClick={onClose} className="border-border text-muted-foreground hover:bg-accent flex-1 rounded-lg border px-4 py-2 text-sm font-medium transition-colors">
                        {t('cancel')}
                    </button>
                    <button
                        onClick={() =>
                            onSave({
                                fullName,
                                username: username || fullName.toLowerCase().replace(/\s+/g, '.'),
                                imgUrl: avatarUrl,
                                doctorProfile: {
                                    licenseNumber: license,
                                    specialties: specialties.split(',').map(s => s.trim()),
                                    experienceYears: parseInt(experience)
                                }
                            } as Partial<DoctorUser>)
                        }
                        className="bg-primary text-primary-foreground hover:bg-primary/90 flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-colors"
                    >
                        {doctor ? t('saveChanges') : t('addDoctor')}
                    </button>
                </div>
            </div>
        </div>
    );
}