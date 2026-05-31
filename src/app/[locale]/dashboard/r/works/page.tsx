'use client';

import { useState, useRef } from 'react';
import { useWorks } from './hooks/useWorks';
import { DataTable } from '@/components/dashboard/widgets/DataTable';
import { cn } from '@/lib/utils';
import {
  Loader2,
  Trash2,
  Plus,
  ImagePlus,
  X,
  Star,
  StarOff,
} from 'lucide-react';
import {
  WorkCategory,
  WorkType,
  WORK_CATEGORIES,
} from '@/lib/schema/works/works.types';

const TYPE_LABELS: Record<WorkType, string> = {
  single: 'صورة واحدة',
  before_after: 'قبل وبعد',
};

const CATEGORY_LABELS: Record<WorkCategory, string> = {
  whitening: 'تبييض الأسنان',
  orthodontics: 'تقويم الأسنان',
  implants: 'زراعة الأسنان',
  cosmetic: 'تجميل الأسنان',
  gums: 'علاج اللثة',
  fillings: 'حشوات تجميلية',
};

export default function WorksPage() {
  const {
    works,
    isLoading,
    createWork,
    deleteWork,
    updateWork,
    uploadImage,
    isCreating,
    isUploading,
  } = useWorks();

  const [filter, setFilter] = useState<string>('all');
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState<{
    title: string;
    description: string;
    category: WorkCategory;
    type: WorkType;
    is_featured: boolean;
  }>({
    title: '',
    description: '',
    category: 'whitening',
    type: 'single',
    is_featured: false,
  });

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [beforeFile, setBeforeFile] = useState<File | null>(null);
  const [afterFile, setAfterFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<{
    image?: string;
    before?: string;
    after?: string;
  }>({});

  const imageRef = useRef<HTMLInputElement>(null);
  const beforeRef = useRef<HTMLInputElement>(null);
  const afterRef = useRef<HTMLInputElement>(null);

  const filtered =
    filter === 'all' ? works : works.filter((w) => w.category === filter);

  const categoryFilters = [
    { label: 'الكل', value: 'all' },
    ...WORK_CATEGORIES.map((c) => ({ label: CATEGORY_LABELS[c], value: c })),
  ];

  function pickFile(
    e: React.ChangeEvent<HTMLInputElement>,
    slot: 'image' | 'before' | 'after',
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    if (slot === 'image') {
      setImageFile(file);
      setPreview((p) => ({ ...p, image: url }));
    }
    if (slot === 'before') {
      setBeforeFile(file);
      setPreview((p) => ({ ...p, before: url }));
    }
    if (slot === 'after') {
      setAfterFile(file);
      setPreview((p) => ({ ...p, after: url }));
    }
  }

  function resetForm() {
    setForm({
      title: '',
      description: '',
      category: 'whitening',
      type: 'single',
      is_featured: false,
    });
    setImageFile(null);
    setBeforeFile(null);
    setAfterFile(null);
    setPreview({});
    setShowForm(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title) return;

    let image_url: string | undefined;
    let before_url: string | undefined;
    let after_url: string | undefined;

    if (form.type === 'single' && imageFile) {
      image_url = await uploadImage({ file: imageFile, folder: 'single' });
    }
    if (form.type === 'before_after') {
      if (beforeFile)
        before_url = await uploadImage({ file: beforeFile, folder: 'before' });
      if (afterFile)
        after_url = await uploadImage({ file: afterFile, folder: 'after' });
    }

    await createWork({ ...form, image_url, before_url, after_url });
    resetForm();
  }

  const columns = [
    {
      key: 'work',
      label: 'العمل',
      render: (w: any) => (
        <div className="flex items-center gap-3">
          {(w.image_url || w.after_url) && (
            <img
              src={w.image_url || w.after_url}
              alt={w.title}
              className="border-border h-12 w-12 rounded-xl border object-cover"
            />
          )}
          <div>
            <p className="text-foreground flex items-center gap-1.5 font-medium">
              {w.title}
              {w.is_featured && (
                <Star className="text-accent fill-accent h-3.5 w-3.5" />
              )}
            </p>
            <p className="text-muted-foreground line-clamp-1 text-xs">
              {w.description}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: 'category',
      label: 'الفئة',
      render: (w: any) => (
        <span className="border-primary/20 bg-primary/10 text-primary rounded-full border px-2.5 py-0.5 text-xs font-medium">
          {CATEGORY_LABELS[w.category as WorkCategory]}
        </span>
      ),
    },
    {
      key: 'type',
      label: 'النوع',
      render: (w: any) => (
        <span className="text-muted-foreground text-sm">
          {TYPE_LABELS[w.type as WorkType]}
        </span>
      ),
    },
    {
      key: 'featured',
      label: 'مميز',
      render: (w: any) => (
        <button
          onClick={() =>
            updateWork({ id: w.id, payload: { is_featured: !w.is_featured } })
          }
          className="hover:bg-accent/10 rounded-full p-1.5 transition-colors"
          title={w.is_featured ? 'إزالة التمييز' : 'تمييز'}
        >
          {w.is_featured ? (
            <Star className="text-accent fill-accent h-4 w-4" />
          ) : (
            <StarOff className="text-muted-foreground h-4 w-4" />
          )}
        </button>
      ),
    },
    {
      key: 'actions',
      label: 'إجراءات',
      render: (w: any) => (
        <button
          onClick={() => deleteWork(w.id)}
          className="text-destructive hover:bg-destructive/10 rounded-full p-2 transition-colors"
          title="حذف"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      ),
    },
  ];

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="text-primary h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Filter + Add */}
      <div className="flex flex-wrap items-center gap-2">
        {categoryFilters.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={cn(
              'rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors',
              filter === f.value
                ? 'bg-primary text-primary-foreground'
                : 'border-border bg-card text-muted-foreground hover:bg-accent border',
            )}
          >
            {f.label}
          </button>
        ))}
        <span className="text-muted-foreground ml-auto text-sm">
          {filtered.length} عمل
        </span>
        <button
          onClick={() => setShowForm((s) => !s)}
          className="bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-1.5 rounded-lg px-4 py-1.5 text-sm font-medium transition-colors"
        >
          <Plus className="h-4 w-4" />
          إضافة عمل
        </button>
      </div>

      {/* Add Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="border-border bg-card space-y-4 rounded-2xl border p-6 shadow-sm"
        >
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-foreground font-bold">إضافة عمل جديد</h3>
            <button type="button" onClick={resetForm}>
              <X className="text-muted-foreground hover:text-foreground h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="text-foreground mb-1.5 block text-sm font-medium">
                العنوان *
              </label>
              <input
                required
                value={form.title}
                onChange={(e) =>
                  setForm((f) => ({ ...f, title: e.target.value }))
                }
                placeholder="مثال: تبييض أسنان شامل"
                className="border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-primary w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="text-foreground mb-1.5 block text-sm font-medium">
                الوصف
              </label>
              <textarea
                value={form.description}
                onChange={(e) =>
                  setForm((f) => ({ ...f, description: e.target.value }))
                }
                placeholder="وصف مختصر للعمل..."
                rows={2}
                className="border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-primary w-full resize-none rounded-xl border px-4 py-2.5 text-sm focus:outline-none"
              />
            </div>

            <div>
              <label className="text-foreground mb-1.5 block text-sm font-medium">
                الفئة *
              </label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    category: e.target.value as WorkCategory,
                  }))
                }
                className="border-border bg-background text-foreground focus:border-primary w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none"
              >
                {WORK_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {CATEGORY_LABELS[c]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-foreground mb-1.5 block text-sm font-medium">
                نوع الصورة *
              </label>
              <select
                value={form.type}
                onChange={(e) =>
                  setForm((f) => ({ ...f, type: e.target.value as WorkType }))
                }
                className="border-border bg-background text-foreground focus:border-primary w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none"
              >
                <option value="single">صورة واحدة</option>
                <option value="before_after">قبل وبعد</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="featured"
                checked={form.is_featured}
                onChange={(e) =>
                  setForm((f) => ({ ...f, is_featured: e.target.checked }))
                }
                className="accent-primary h-4 w-4"
              />
              <label htmlFor="featured" className="text-foreground text-sm">
                تمييز هذا العمل
              </label>
            </div>
          </div>

          {/* Image Upload */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {form.type === 'single' ? (
              <div
                onClick={() => imageRef.current?.click()}
                className="border-border bg-secondary/30 hover:border-primary/40 hover:bg-secondary/50 relative flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed p-6 transition-colors"
              >
                {preview.image ? (
                  <img
                    src={preview.image}
                    className="h-32 w-full rounded-lg object-cover"
                  />
                ) : (
                  <>
                    <ImagePlus className="text-muted-foreground h-8 w-8" />
                    <span className="text-muted-foreground text-sm">
                      رفع صورة
                    </span>
                  </>
                )}
                <input
                  ref={imageRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => pickFile(e, 'image')}
                />
              </div>
            ) : (
              <>
                <div
                  onClick={() => beforeRef.current?.click()}
                  className="border-border bg-secondary/30 hover:border-primary/40 hover:bg-secondary/50 relative flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed p-6 transition-colors"
                >
                  {preview.before ? (
                    <img
                      src={preview.before}
                      className="h-32 w-full rounded-lg object-cover"
                    />
                  ) : (
                    <>
                      <ImagePlus className="text-muted-foreground h-8 w-8" />
                      <span className="text-muted-foreground text-sm">
                        صورة قبل
                      </span>
                    </>
                  )}
                  <input
                    ref={beforeRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => pickFile(e, 'before')}
                  />
                </div>
                <div
                  onClick={() => afterRef.current?.click()}
                  className="border-border bg-secondary/30 hover:border-primary/40 hover:bg-secondary/50 relative flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed p-6 transition-colors"
                >
                  {preview.after ? (
                    <img
                      src={preview.after}
                      className="h-32 w-full rounded-lg object-cover"
                    />
                  ) : (
                    <>
                      <ImagePlus className="text-muted-foreground h-8 w-8" />
                      <span className="text-muted-foreground text-sm">
                        صورة بعد
                      </span>
                    </>
                  )}
                  <input
                    ref={afterRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => pickFile(e, 'after')}
                  />
                </div>
              </>
            )}
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={resetForm}
              className="border-border text-muted-foreground hover:bg-secondary rounded-xl border px-5 py-2 text-sm transition-colors"
            >
              إلغاء
            </button>
            <button
              type="submit"
              disabled={isCreating || isUploading}
              className="bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-2 rounded-xl px-5 py-2 text-sm font-medium transition-colors disabled:opacity-60"
            >
              {(isCreating || isUploading) && (
                <Loader2 className="h-4 w-4 animate-spin" />
              )}
              حفظ العمل
            </button>
          </div>
        </form>
      )}

      <DataTable
        columns={columns}
        data={filtered}
        keyExtractor={(w) => w.id}
        emptyMessage="لا توجد أعمال في هذه الفئة"
      />
    </div>
  );
}
