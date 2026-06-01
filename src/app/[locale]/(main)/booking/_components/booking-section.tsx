'use client';

import { Form } from '@/components/ui/form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';
import { useTranslations } from 'next-intl';
import { useMemo, useState } from 'react';
import SectionHeader from '@/components/shared/section-header';
import useBooking from '../hooks/useBooking';
import { BookingPersonalFields } from './BookingPersonalFields';
import { BookingNoteField } from './BookingNoteField';
import { bookingSchema, BookingType } from '../schemas/booking.inputs.schema';
import useUser from '@/app/[locale]/hooks/useGetUser';
import useDepartment from '@/app/[locale]/dashboard/r/departments/hooks/useDepartment';
import useDoctor from '@/app/[locale]/dashboard/r/doctors/hooks/useDoctor';
import useSchedule from '../hooks/useSchedules';
import { Building2, UserRound, CalendarDays, AlertCircle, Check } from 'lucide-react';
import { FormField, FormItem } from '@/components/ui/form';
import { cn } from '@/lib/utils';

interface BookingSectionProps {
  hideHeader?: boolean;
}

const DAYS_OF_WEEK = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
const DAYS_MAPPING: Record<string, string> = {
  SUNDAY: 'الأحد',
  MONDAY: 'الإثنين',
  TUESDAY: 'الثلاثاء',
  WEDNESDAY: 'الأربعاء',
  THURSDAY: 'الخميس',
  FRIDAY: 'الجمعة',
  SATURDAY: 'السبت',
};

function getActualDateString(targetDayName: string): string {
  const now = new Date();
  let daysToAdd = DAYS_OF_WEEK.indexOf(targetDayName) - now.getDay();
  if (daysToAdd < 0) daysToAdd += 7;
  const targetDate = new Date(now);
  targetDate.setDate(targetDate.getDate() + daysToAdd);
  return targetDate.toISOString().split('T')[0];
}

export default function BookingSection({ hideHeader = false }: BookingSectionProps) {
  const t = useTranslations('booking');
  const { createBooking, isLoading } = useBooking();
  const { user } = useUser();
  const { departments } = useDepartment();
  const { doctors } = useDoctor();

  const [selectedDayTab, setSelectedDayTab] = useState<string>('');

  const form = useForm<BookingType>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: '',
      phone: '',
      service: '',
      doctor_id: '',
      appointmentDate: '',
      date: '',
      time_slot: '',
      schedule_id: '',
      note: '',
    },
  });

  const selectedDepartmentId = useWatch({ control: form.control, name: 'service' });
  const selectedDoctorId = useWatch({ control: form.control, name: 'doctor_id' });
  const appointmentDate = useWatch({ control: form.control, name: 'appointmentDate' });

  // Filter doctors by selected department
  const availableDoctors = useMemo(() => {
    if (!selectedDepartmentId) return [];
    return doctors.filter((doc: any) => {
      const deptId = String(doc.doctorProfile?.department_id || '').trim();
      return deptId === String(selectedDepartmentId).trim();
    });
  }, [doctors, selectedDepartmentId]);

  // Fetch schedule slots for selected doctor
  const { data: slots = [] } = useSchedule(selectedDoctorId || undefined, appointmentDate || '');

  // Valid future slots
  const now = new Date();
  const currentDayIndex = now.getDay();
  const currentTimeMinutes = now.getHours() * 60 + now.getMinutes();

  const validSlots = slots.filter((slot) => {
    if (!selectedDoctorId) return false;
    const slotDayIndex = DAYS_OF_WEEK.indexOf(slot.day_of_week);
    if (slotDayIndex === -1 || slotDayIndex < currentDayIndex) return false;
    if (slotDayIndex === currentDayIndex) {
      const [slotHour, slotMin] = slot.time.split(':').map(Number);
      if (slotHour * 60 + slotMin <= currentTimeMinutes) return false;
    }
    return true;
  });

  const uniqueDays = Array.from(new Set(validSlots.map((s) => s.day_of_week))).sort(
    (a, b) => DAYS_OF_WEEK.indexOf(a) - DAYS_OF_WEEK.indexOf(b),
  );

  const daySlots = validSlots
    .filter((s) => s.day_of_week === selectedDayTab)
    .sort((a, b) => a.time.localeCompare(b.time));

  const onSubmit = async (formData: BookingType) => {
    if (!user?.id) return;
    createBooking({
      patient_id: user.id,
      name: formData.name,
      phone: formData.phone,
      service: formData.service,
      note: formData.note ?? '',
      status: 'PENDING',
      time_slot: formData.time_slot ?? '',
      duration: '',
      doctor_id: formData.doctor_id ?? '',
      appointmentDate: formData.appointmentDate ?? formData.date ?? '',
      schedule_id: formData.schedule_id ?? '',
    } as any);
  };

  // When department changes, reset doctor + schedule
  const handleDepartmentSelect = (deptId: string) => {
    form.setValue('service', deptId);
    form.setValue('doctor_id', '');
    form.setValue('date', '');
    form.setValue('time_slot', '');
    form.setValue('appointmentDate', '');
    setSelectedDayTab('');
  };

  // When doctor changes, reset schedule
  const handleDoctorSelect = (doctorId: string) => {
    form.setValue('doctor_id', doctorId);
    form.setValue('date', '');
    form.setValue('time_slot', '');
    form.setValue('appointmentDate', '');
    setSelectedDayTab('');
  };

  return (
    <section id="booking" className="relative mt-16 mb-16 w-full scroll-mt-24 overflow-hidden">
      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col">
        {!hideHeader && (
          <SectionHeader badge={t('title')} title={t('title')} theme="light" className="mb-10 w-full" />
        )}

        <div className="bg-card/80 border-border/60 shadow-accent/5 w-full rounded-3xl border p-6 shadow-2xl backdrop-blur-md sm:p-8 lg:p-10">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              {/* ── Personal Fields ───────────────────────────────────────── */}
              <BookingPersonalFields form={form} />

              {/* ── Step 1: Department / Service ─────────────────────────── */}
              <div className="border-border/40 border-t pt-6 space-y-4">
                <h3 className="flex items-center gap-2.5 text-sm font-semibold text-foreground border-b border-border pb-3">
                  <span className="flex items-center justify-center w-7 h-7 rounded-full bg-secondary/20 text-foreground shrink-0">
                    <Building2 size={15} />
                  </span>
                  اختيار القسم / الخدمة
                </h3>

                <div className="grid sm:grid-cols-2 gap-3">
                  {departments.length === 0 && (
                    <p className="text-muted-foreground text-xs sm:col-span-2 text-center py-4">
                      لا توجد أقسام متاحة حالياً.
                    </p>
                  )}
                  {departments.map((dept: any) => {
                    const isSelected = selectedDepartmentId === dept.id;
                    return (
                      <button
                        key={dept.id}
                        type="button"
                        onClick={() => handleDepartmentSelect(dept.id)}
                        className={cn(
                          'relative flex items-start gap-3 rounded-xl border p-4 text-start transition-all duration-200',
                          isSelected
                            ? 'border-primary bg-primary/5 shadow-sm ring-1 ring-primary/30'
                            : 'border-border/60 bg-card/50 hover:border-primary/30 hover:bg-card',
                        )}
                      >
                        <div className={cn(
                          'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors',
                          isSelected ? 'bg-primary text-primary-foreground' : 'bg-secondary/30 text-foreground',
                        )}>
                          <Building2 size={16} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={cn('text-sm font-semibold truncate', isSelected ? 'text-primary' : 'text-foreground')}>
                            {dept.name}
                          </p>
                          {dept.description && (
                            <p className="text-muted-foreground text-xs mt-0.5 line-clamp-1">{dept.description}</p>
                          )}
                        </div>
                        {isSelected && (
                          <div className="absolute top-3 end-3 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                            <Check size={11} />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                {form.formState.errors.service && (
                  <div className="text-xs text-destructive mt-2 p-3 bg-destructive/10 border border-destructive/20 rounded-xl flex items-center gap-2">
                    <AlertCircle size={14} className="shrink-0" />
                    <span className="font-medium">يرجى اختيار القسم أولاً</span>
                  </div>
                )}
              </div>

              {/* ── Step 2: Doctor ───────────────────────────────────────── */}
              {selectedDepartmentId && (
                <div className="border-border/40 border-t pt-6 space-y-4">
                  <h3 className="flex items-center gap-2.5 text-sm font-semibold text-foreground border-b border-border pb-3">
                    <span className="flex items-center justify-center w-7 h-7 rounded-full bg-secondary/20 text-foreground shrink-0">
                      <UserRound size={15} />
                    </span>
                    اختيار الطبيب المعالج
                  </h3>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {availableDoctors.length === 0 ? (
                      <div className="sm:col-span-2 text-muted-foreground rounded-xl border border-dashed p-6 text-center text-xs">
                        لا يوجد أطباء متاحون في هذا القسم حالياً.
                      </div>
                    ) : (
                      availableDoctors.map((doc: any) => {
                        const isSelected = selectedDoctorId === doc.id;
                        return (
                          <button
                            key={doc.id}
                            type="button"
                            onClick={() => handleDoctorSelect(doc.id)}
                            className={cn(
                              'relative flex items-start gap-3 rounded-xl border p-4 text-start transition-all duration-200',
                              isSelected
                                ? 'border-primary bg-primary/5 shadow-sm ring-1 ring-primary/30'
                                : 'border-border/60 bg-card/50 hover:border-primary/30 hover:bg-card',
                            )}
                          >
                            {doc.imgUrl ? (
                              <img
                                src={doc.imgUrl}
                                alt={doc.fullName || doc.username}
                                className="h-10 w-10 shrink-0 rounded-full object-cover border border-border"
                              />
                            ) : (
                              <div className={cn(
                                'flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold border',
                                isSelected
                                  ? 'bg-primary text-primary-foreground border-primary'
                                  : 'bg-secondary/30 text-foreground border-border',
                              )}>
                                {(doc.fullName || doc.username || '??').slice(0, 2).toUpperCase()}
                              </div>
                            )}
                            <div className="flex-1 min-w-0">
                              <p className={cn('text-sm font-semibold truncate', isSelected ? 'text-primary' : 'text-foreground')}>
                                {doc.fullName || doc.username}
                              </p>
                              {doc.doctorProfile?.specialty && (
                                <p className="text-muted-foreground text-xs mt-0.5">
                                  {doc.doctorProfile.specialty}
                                </p>
                              )}
                              {doc.doctorProfile?.experienceYears > 0 && (
                                <p className="text-muted-foreground text-[10px] mt-0.5">
                                  {doc.doctorProfile.experienceYears} سنة خبرة
                                </p>
                              )}
                            </div>
                            {isSelected && (
                              <div className="absolute top-3 end-3 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                                <Check size={11} />
                              </div>
                            )}
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>
              )}

              {/* ── Step 3: Schedule ─────────────────────────────────────── */}
              {selectedDoctorId && (
                <div className="border-border/40 border-t pt-6 space-y-4">
                  <h3 className="flex items-center gap-2.5 text-sm font-semibold text-foreground border-b border-border pb-3">
                    <span className="flex items-center justify-center w-7 h-7 rounded-full bg-secondary/20 text-foreground shrink-0">
                      <CalendarDays size={15} />
                    </span>
                    اختيار الموعد المتاح
                  </h3>

                  <FormField
                    control={form.control}
                    name="date"
                    render={({ field }) => (
                      <FormItem className="space-y-4">
                        {/* Day tabs */}
                        {uniqueDays.length > 0 && (
                          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-border/40 w-full">
                            {uniqueDays.map((dayName) => {
                              const isDay = selectedDayTab === dayName;
                              const count = validSlots.filter((s) => s.day_of_week === dayName).length;
                              return (
                                <button
                                  key={dayName}
                                  type="button"
                                  onClick={() => {
                                    setSelectedDayTab(dayName);
                                    form.setValue('appointmentDate', getActualDateString(dayName));
                                    field.onChange('');
                                    form.setValue('time_slot', '');
                                  }}
                                  className={cn(
                                    'flex gap-1 px-4 py-2 rounded-xl text-xs font-medium whitespace-nowrap border transition-all',
                                    isDay
                                      ? 'bg-primary text-primary-foreground border-primary'
                                      : 'bg-background hover:bg-muted text-muted-foreground border-border/80',
                                  )}
                                >
                                  <span className={cn(
                                    'px-1.5 py-0.5 rounded-full text-[10px]',
                                    isDay ? 'bg-primary-foreground/20' : 'bg-secondary',
                                  )}>
                                    {count}
                                  </span>
                                  {DAYS_MAPPING[dayName]}
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {/* Time slots */}
                        <div className="flex flex-col gap-2 w-full">
                          {uniqueDays.length === 0 ? (
                            <div className="p-6 border border-dashed rounded-xl text-center text-xs text-muted-foreground">
                              لا توجد مواعيد متاحة هذا الأسبوع لهذا الطبيب.
                            </div>
                          ) : !selectedDayTab ? (
                            <div className="p-6 border border-dashed rounded-xl text-center text-xs text-muted-foreground">
                              اختر يوماً من الأعلى لعرض المواعيد المتاحة.
                            </div>
                          ) : daySlots.length === 0 ? (
                            <div className="p-6 border border-dashed rounded-xl text-center text-xs text-muted-foreground">
                              لا توجد مواعيد متاحة في هذا اليوم.
                            </div>
                          ) : (
                            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                              {daySlots.map((slot) => {
                                const isBooked = !!slot.is_booked;
                                const isSelected = field.value === slot.id;
                                return (
                                  <button
                                    key={slot.id}
                                    type="button"
                                    disabled={isBooked}
                                    onClick={() => {
                                      if (isBooked) return;
                                      field.onChange(slot.id);
                                      form.setValue('time_slot', slot.time);
                                      form.setValue('schedule_id', slot.schedule_id);
                                    }}
                                    className={cn(
                                      'px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 border',
                                      isBooked
                                        ? 'bg-muted text-muted-foreground border-border cursor-not-allowed opacity-50 line-through'
                                        : isSelected
                                          ? 'bg-primary text-primary-foreground border-primary shadow-sm ring-2 ring-primary/30'
                                          : 'bg-card text-foreground border-border/70 hover:border-primary/40 hover:bg-primary/5',
                                    )}
                                  >
                                    {slot.time}
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>

                        {form.formState.errors.date && (
                          <p className="text-xs text-destructive mt-1 flex items-center gap-1">
                            <AlertCircle size={12} className="shrink-0" />
                            يرجى اختيار موعد
                          </p>
                        )}
                      </FormItem>
                    )}
                  />
                </div>
              )}

              {/* ── Note + Submit ─────────────────────────────────────────── */}
              <div className="border-border/40 border-t pt-6">
                <BookingNoteField form={form} isLoading={isLoading} />
              </div>
            </form>
          </Form>
        </div>
      </div>
    </section>
  );
}