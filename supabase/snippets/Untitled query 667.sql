-- 1. إضافة عمود الـ service_id كـ مصفوفة وعمود الاسم لجدول الدكاترة
ALTER TABLE public.doctors 
ADD COLUMN IF NOT EXISTS service_id UUID[],
ADD COLUMN IF NOT EXISTS name_ar VARCHAR(255); -- إضافة عمود الاسم باللغة العربية

-- 2. تنظيف جدول الدكاترة فقط ومسح أي داتا قديمة فيه
TRUNCATE TABLE public.doctors CASCADE;

-- 3. إدخال الدكاترة مباشرة مع الأسماء والـ IDs بتاعة الخدمات جوه الـ Array
INSERT INTO public.doctors (id, name_ar, specialty, license_number, experience_years, bio, service_id) VALUES
(
    '11111111-1111-1111-1111-111111111111', 
    'د. محمد أحمد عثمان', -- الاسم هنا
    'General Medicine', 
    'LC-100293', 
    12, 
    'استشاري الطب العام والباطنة، خبرة أكثر من 12 عاماً في علاج الأمراض المزمنة ومتابعة الحالات الحرجة.',
    ARRAY['a4ae5afa-cf82-4173-83de-8c203c7669ac'::UUID] 
),
(
    '22222222-2222-2222-2222-222222222222', 
    'د. سارة محمود علي', -- الاسم هنا
    'Dentistry', 
    'LC-400582', 
    8, 
    'أخصائية جراحة وتجميل الأسنان، متخصصة في ابتسامة هوليود وتبييض الأسنان بأحدث تقنيات الليزر.',
    ARRAY['d17d2d55-07e6-47f8-b315-89c5e7c0a1b7'::UUID] 
),
(
    '33333333-3333-3333-3333-333333333333', 
    'د. خالد عبد الرحمن', -- الاسم هنا
    'Pediatrics', 
    'LC-200911', 
    15, 
    'أستاذ طب الأطفال وحديثي الولادة بمستشفيات جامعة الأزهر، خبير في متابعة نمو الأطفال وتغذيتهم الصحية.',
    ARRAY['d7093f56-3c69-4fd0-a3b8-37277ea5d2a0'::UUID, '73471d69-c42e-49bc-af2e-5f9e532a3c82'::UUID]
)
ON CONFLICT (id) DO UPDATE SET
    name_ar = EXCLUDED.name_ar, -- تحديث الاسم عند التضارب
    specialty = EXCLUDED.specialty,
    license_number = EXCLUDED.license_number,
    experience_years = EXCLUDED.experience_years,
    bio = EXCLUDED.bio,
    service_id = EXCLUDED.service_id;