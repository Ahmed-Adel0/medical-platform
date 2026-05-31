'use client';

import { useState } from 'react';
import {
  Clock,
  Plus,
  Trash2,
  Pencil,
  Loader2,
  CalendarDays,
  X,
} from 'lucide-react';
import { useSchedules } from './hooks/useSchedules';
import useDoctor from '../doctors/hooks/useDoctor';
import { ScheduleInput } from '@/lib/services/schedules/schedules.service';
import { cn } from '@/lib/utils';

// ─── Constants ────────────────────────────────────────────────────────────────
const DAY_LABELS: Record<string, string> = {
  SUNDAY: 'الأحد',
  MONDAY: 'الاثنين',
  TUESDAY: 'الثلاثاء',
  WEDNESDAY: 'الأربعاء',
  THURSDAY: 'الخميس',
  FRIDAY: 'الجمعة',
  SATURDAY: 'السبت',
};

const DAYS = Object.keys(DAY_LABELS);

const DAY_COLORS: Record<string, string> = {
  SUNDAY:
    'bg-rose-50    text-rose-700    border-rose-200    dark:bg-rose-900/20    dark:text-rose-300',
  MONDAY:
    'bg-blue-50    text-blue-700    border-blue-200    dark:bg-blue-900/20    dark:text-blue-300',
  TUESDAY:
    'bg-violet-50  text-violet-700  border-violet-200  dark:bg-violet-900/20  dark:text-violet-300',
  WEDNESDAY:
    'bg-amber-50   text-amber-700   border-amber-200   dark:bg-amber-900/20   dark:text-amber-300',
  THURSDAY:
    'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-300',
  FRIDAY:
    'bg-red-50     text-red-700     border-red-200     dark:bg-red-900/20     dark:text-red-300',
  SATURDAY:
    'bg-sky-50     text-sky-700     border-sky-200     dark:bg-sky-900/20     dark:text-sky-300',
};

// ─── Empty form ───────────────────────────────────────────────────────────────
const EMPTY_FORM: ScheduleInput = {
  doctor_id: '',
  day_of_week: 'SUNDAY',
  start_time: '09:00',
  end_time: '17:00',
  slot_duration: 30,
  is_active: true,
};

// ─── Schedule Form ────────────────────────────────────────────────────────────
function ScheduleForm({
  doctors,
  initial,
  onSave,
  onClose,
  isSaving,
}: {
  doctors: any[];
  initial: ScheduleInput & { id?: string };
  onSave: (data: ScheduleInput[], id?: string) => void;
  onClose: () => void;
  isSaving: boolean;
}) {
  const isEdit = !!(initial as any).id;

  const [form, setForm] = useState({
    doctor_id: initial.doctor_id,
    days: isEdit ? [initial.day_of_week] : (initial.day_of_week ? [initial.day_of_week] : [] as string[]),
    start_time: initial.start_time,
    end_time: initial.end_time,
    slot_duration: initial.slot_duration,
    is_active: initial.is_active ?? true,
  });

  const set = (k: string, v: any) => setForm((f) => ({ ...f, [k]: v }));

  function toggleDay(day: string) {
    if (isEdit) return; // في التعديل يوم واحد بس
    setForm((f) => ({
      ...f,
      days: f.days.includes(day)
        ? f.days.filter((d) => d !== day)
        : [...f.days, day],
    }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.doctor_id) return;
    if (!isEdit && form.days.length === 0) return;

    const records: ScheduleInput[] = isEdit
      ? [
          {
            doctor_id: form.doctor_id,
            day_of_week: initial.day_of_week,
            start_time: form.start_time,
            end_time: form.end_time,
            slot_duration: form.slot_duration,
            is_active: form.is_active,
          },
        ]
      : form.days.map((day) => ({
          doctor_id: form.doctor_id,
          day_of_week: day,
          start_time: form.start_time,
          end_time: form.end_time,
          slot_duration: form.slot_duration,
          is_active: form.is_active,
        }));

    onSave(records, (initial as any).id);
  }

  return (
    <div className="border-border bg-card rounded-2xl border p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="text-foreground font-bold">
          {isEdit ? 'تعديل الجدول' : 'إضافة جدول جديد'}
        </h3>
        <button type="button" onClick={onClose}>
          <X className="text-muted-foreground hover:text-foreground h-4 w-4" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Doctor */}
          <div className="sm:col-span-2">
            <label className="text-foreground mb-1.5 block text-sm font-medium">
              الطبيب *
            </label>
            <select
              required
              value={form.doctor_id}
              onChange={(e) => set('doctor_id', e.target.value)}
              className="border-border bg-background text-foreground focus:border-primary w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none"
            >
              <option value="">اختر طبيب</option>
              {doctors.map((d: any) => (
                <option key={d.id} value={d.id}>
                  {d.fullName || d.username || d.id}
                </option>
              ))}
            </select>
          </div>

          {/* Days */}
          <div className="sm:col-span-2">
            <label className="text-foreground mb-2 block text-sm font-medium">
              {isEdit ? 'اليوم' : 'الأيام *'}
            </label>
            {isEdit ? (
              <span
                className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${DAY_COLORS[initial.day_of_week]}`}
              >
                {DAY_LABELS[initial.day_of_week]}
              </span>
            ) : (
              <div className="flex flex-wrap gap-2">
                {DAYS.map((day) => {
                  const active = form.days.includes(day);
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => toggleDay(day)}
                      className={cn(
                        'rounded-full border px-3 py-1 text-xs font-semibold transition-all',
                        active
                          ? DAY_COLORS[day]
                          : 'border-border text-muted-foreground hover:bg-muted',
                      )}
                    >
                      {DAY_LABELS[day]}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Slot duration */}
          <div>
            <label className="text-foreground mb-1.5 block text-sm font-medium">
              مدة الجلسة (دقيقة) *
            </label>
            <select
              value={form.slot_duration}
              onChange={(e) => set('slot_duration', Number(e.target.value))}
              className="border-border bg-background text-foreground focus:border-primary w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none"
            >
              {[15, 20, 30, 45, 60].map((v) => (
                <option key={v} value={v}>
                  {v} دقيقة
                </option>
              ))}
            </select>
          </div>

          {/* Start time */}
          <div>
            <label className="text-foreground mb-1.5 block text-sm font-medium">
              من *
            </label>
            <input
              type="time"
              value={form.start_time}
              onChange={(e) => set('start_time', e.target.value)}
              className="border-border bg-background text-foreground focus:border-primary w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none"
            />
          </div>

          {/* End time */}
          <div>
            <label className="text-foreground mb-1.5 block text-sm font-medium">
              إلى *
            </label>
            <input
              type="time"
              value={form.end_time}
              onChange={(e) => set('end_time', e.target.value)}
              className="border-border bg-background text-foreground focus:border-primary w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none"
            />
          </div>

          {/* Active */}
          <div className="flex items-center gap-2 sm:col-span-2">
            <input
              type="checkbox"
              id="is_active"
              checked={form.is_active}
              onChange={(e) => set('is_active', e.target.checked)}
              className="accent-primary h-4 w-4"
            />
            <label htmlFor="is_active" className="text-foreground text-sm">
              الجدول نشط
            </label>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="border-border text-muted-foreground hover:bg-secondary rounded-xl border px-5 py-2 text-sm"
          >
            إلغاء
          </button>
          <button
            type="submit"
            disabled={isSaving || (!isEdit && form.days.length === 0)}
            className="bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-2 rounded-xl px-5 py-2 text-sm font-medium disabled:opacity-60"
          >
            {isSaving && <Loader2 className="h-4 w-4 animate-spin" />}
            حفظ
          </button>
        </div>
      </form>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function SchedulesPage() {
  const {
    schedules,
    isLoading,
    createSchedule,
    updateSchedule,
    deleteSchedule,
    isCreating,
    isUpdating,
  } = useSchedules();
  const { doctors } = useDoctor();

  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<any | null>(null);
  const [filterDoctor, setFilterDoctor] = useState<string>('all');

  // تجميع الجداول حسب الطبيب لاستخراج أسماء الأطباء المتوفرة للفلترة
  const doctorSchedules = schedules.reduce(
    (acc: Record<string, any[]>, s: any) => {
      const name =
        s.doctors?.profiles?.full_name ||
        s.doctors?.profiles?.username ||
        s.doctor_id;
      if (!acc[name]) acc[name] = [];
      acc[name].push(s);
      return acc;
    },
    {},
  );

  // تصفية الأطباء بناء على الفلتر المختار
  const filteredDoctors = filterDoctor === 'all'
    ? doctors
    : doctors.filter(doc => {
        const name = doc.fullName || doc.username || doc.id;
        return name === filterDoctor;
      });

  async function handleSave(records: ScheduleInput[], id?: string) {
    if (id) {
      // تعديل — record واحد
      await updateSchedule({ id, input: records[0] });
    } else {
      // إضافة — insert لكل يوم
      for (const record of records) {
        await createSchedule(record);
      }
    }
    setShowForm(false);
    setEditing(null);
  }

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="text-primary h-8 w-8 animate-spin" />
      </div>
    );
  }

  const doctorNames = Object.keys(doctorSchedules);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Filter by doctor */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilterDoctor('all')}
            className={cn(
              'rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors',
              filterDoctor === 'all'
                ? 'bg-primary text-primary-foreground'
                : 'border-border bg-card text-muted-foreground hover:bg-accent border',
            )}
          >
            الكل
          </button>
          {doctorNames.map((name) => (
            <button
              key={name}
              onClick={() => setFilterDoctor(name)}
              className={cn(
                'rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors',
                filterDoctor === name
                  ? 'bg-primary text-primary-foreground'
                  : 'border-border bg-card text-muted-foreground hover:bg-accent border',
              )}
            >
              {name}
            </button>
          ))}
        </div>

        <button
          onClick={() => {
            setEditing(null);
            setShowForm(true);
          }}
          className="bg-primary text-primary-foreground hover:bg-primary/90 mr-auto flex items-center gap-1.5 rounded-lg px-4 py-1.5 text-sm font-medium"
        >
          <Plus className="h-4 w-4" />
          إضافة جدول
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <ScheduleForm
          doctors={doctors}
          initial={editing ?? EMPTY_FORM}
          onSave={handleSave}
          onClose={() => {
            setShowForm(false);
            setEditing(null);
          }}
          isSaving={isCreating || isUpdating}
        />
      )}

      {/* Empty State */}
      {filteredDoctors.length === 0 && (
        <div className="border-border flex flex-col items-center justify-center rounded-xl border border-dashed py-16 text-center">
          <CalendarDays className="text-muted-foreground/40 mb-3 h-10 w-10" />
          <p className="text-muted-foreground text-sm">لا توجد جداول مواعيد</p>
        </div>
      )}

      {/* Schedules Matrix Grid Table */}
      {filteredDoctors.length > 0 && (
        <div className="border-border bg-card overflow-hidden rounded-2xl border shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] border-collapse text-sm">
              <thead>
                <tr className="border-border bg-muted/40 border-b">
                  <th className="text-muted-foreground px-5 py-4 text-right text-xs font-semibold">
                    الطبيب
                  </th>
                  {DAYS.map((day) => (
                    <th
                      key={day}
                      className="text-muted-foreground px-4 py-4 text-center text-xs font-semibold"
                    >
                      {DAY_LABELS[day]}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {filteredDoctors.map((doc) => {
                  const docName = doc.fullName || doc.username || doc.id;
                  return (
                    <tr
                      key={doc.id}
                      className="hover:bg-muted/5 transition-colors"
                    >
                      {/* Doctor Info */}
                      <td className="px-5 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          {doc.imgUrl ? (
                            <img
                              src={doc.imgUrl}
                              alt={docName}
                              className="border-border h-9 w-9 rounded-full border object-cover"
                            />
                          ) : (
                            <div className="bg-primary/10 text-primary flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold font-sans">
                              {docName.slice(0, 2).toUpperCase()}
                            </div>
                          )}
                          <div>
                            <p className="text-foreground font-medium">{docName}</p>
                            <p className="text-muted-foreground text-xs">
                              {doc.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Days Columns */}
                      {DAYS.map((day) => {
                        const slot = schedules.find(
                          (s: any) => s.doctor_id === doc.id && s.day_of_week === day
                        );

                        return (
                          <td
                            key={day}
                            className="px-3 py-4 text-center"
                          >
                            {slot ? (
                              <div className="group bg-background border-border relative inline-flex flex-col items-center justify-center rounded-xl border px-3 py-2 min-w-[110px] transition-all hover:border-primary/30 hover:shadow-sm">
                                {/* Time Range */}
                                <div className="text-foreground flex items-center gap-1.5 text-xs font-semibold">
                                  <Clock className="text-primary h-3.5 w-3.5" />
                                  <span>
                                    {slot.start_time.slice(0, 5)} - {slot.end_time.slice(0, 5)}
                                  </span>
                                </div>
                                
                                {/* Slot Duration */}
                                <span className="text-muted-foreground mt-1 text-[10px]">
                                  كل {slot.slot_duration} دقيقة
                                </span>

                                {/* Active Status */}
                                {!slot.is_active && (
                                  <span className="mt-1 inline-flex rounded-full bg-red-50 px-1.5 py-0.5 text-[9px] font-medium text-red-600 dark:bg-red-900/20 dark:text-red-300">
                                    غير نشط
                                  </span>
                                )}

                                {/* Hover actions */}
                                <div className="bg-background/95 border-border absolute inset-0 flex items-center justify-center gap-1.5 rounded-xl border opacity-0 backdrop-blur-[1px] transition-all group-hover:opacity-100">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setEditing({ ...slot, ...EMPTY_FORM, ...slot });
                                      setShowForm(true);
                                    }}
                                    className="text-muted-foreground hover:bg-primary/10 hover:text-primary rounded-lg p-1.5 transition-colors"
                                    title="تعديل"
                                  >
                                    <Pencil className="h-3.5 w-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      if (window.confirm('هل أنت متأكد من حذف هذا الموعد؟')) {
                                        deleteSchedule(slot.id);
                                      }
                                    }}
                                    className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive rounded-lg p-1.5 transition-colors"
                                    title="حذف"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => {
                                  setEditing(null);
                                  const initialForm = {
                                    ...EMPTY_FORM,
                                    doctor_id: doc.id,
                                    day_of_week: day,
                                  };
                                  setEditing(initialForm);
                                  setShowForm(true);
                                }}
                                className="text-muted-foreground/30 hover:border-primary/30 hover:bg-primary/5 hover:text-primary flex h-8 w-8 items-center justify-center rounded-lg border border-dashed border-border/60 mx-auto transition-all hover:scale-105"
                                title="إضافة موعد"
                              >
                                <Plus className="h-4 w-4" />
                              </button>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
