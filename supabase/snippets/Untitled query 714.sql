-- 1. تصفير البيانات القديمة من الجداول عشان ما تعملش تعارض مع الشرط الجديد
TRUNCATE TABLE public.patients CASCADE;
TRUNCATE TABLE public.doctors CASCADE;
TRUNCATE TABLE public.profiles CASCADE;

-- 2. حذف الشرط القديم (لو موجود)
ALTER TABLE public.profiles 
DROP CONSTRAINT IF EXISTS text_role_check;

-- 3. إضافة الشرط الجديد النظيف بالحروف الكبيرة (Uppercase)
ALTER TABLE public.profiles 
ADD CONSTRAINT text_role_check 
CHECK (role IN ('DOCTOR', 'PATIENT', 'ADMIN'));