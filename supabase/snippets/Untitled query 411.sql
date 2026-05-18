-- 1. إنشاء جدول البروفايل العام (profiles) في الـ public schema
-- هذا الجدول يرتبط مباشرة بجدول auth.users التلقائي في سوبابيز
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    role TEXT NOT NULL CONSTRAINT text_role_check CHECK (role IN ('PATIENT', 'DOCTOR', 'ADMIN')),
    status TEXT NOT NULL DEFAULT 'ACTIVE' CONSTRAINT text_status_check CHECK (status IN ('PENDING', 'ACTIVE', 'SUSPENDED')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 2. إنشاء جدول تفاصيل الأطباء (doctors)
-- المعرّف (id) هنا هو Primary Key وفي نفس الوقت Foreign Key يعود على الـ profiles
CREATE TABLE public.doctors (
    id UUID PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
    specialty TEXT NOT NULL DEFAULT 'General',
    license_number TEXT UNIQUE NOT NULL,
    experience_years INTEGER NOT NULL DEFAULT 0 CONSTRAINT check_exp_years CHECK (experience_years >= 0),
    bio TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 3. إنشاء جدول تفاصيل المرضى (patients)
-- المعرّف (id) هنا هو Primary Key وفي نفس الوقت Foreign Key يعود على الـ profiles
CREATE TABLE public.patients (
    id UUID PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
    date_of_birth DATE,
    blood_type TEXT CONSTRAINT check_blood_type CHECK (blood_type IN ('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- ─── إضافات احترافية لإدارة تحديث التواريخ تلقائياً (Trigger) ───

-- دالة لتحديث حقل updated_at تلقائياً عند تعديل أي سطر
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ربط الدالة بالجداول الثلاثة لتعمل تلقائياً عند الـ Update
CREATE TRIGGER set_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER set_doctors_updated_at BEFORE UPDATE ON public.doctors FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER set_patients_updated_at BEFORE UPDATE ON public.patients FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
