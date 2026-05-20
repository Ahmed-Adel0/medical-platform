-- 1. DROP THE TRIGGER TO PREVENT BLOCKED DELETIONS
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- 2. RESET ALL DATA IN PUBLIC SCHEMAS (WIPE OUT EVERYTHING)
TRUNCATE TABLE public.bookings RESTART IDENTITY CASCADE;
TRUNCATE TABLE public.doctor_schedules RESTART IDENTITY CASCADE;
TRUNCATE TABLE public.patients RESTART IDENTITY CASCADE;
TRUNCATE TABLE public.doctors RESTART IDENTITY CASCADE;
TRUNCATE TABLE public.profiles RESTART IDENTITY CASCADE;

-- 3. RESET ALL SUPABASE AUTH DATA (WIPE OUT USERS & SESSIONS)
TRUNCATE TABLE auth.refresh_tokens CASCADE;
TRUNCATE TABLE auth.identities CASCADE;
TRUNCATE TABLE auth.sessions CASCADE;
TRUNCATE TABLE auth.users CASCADE;

-- 4. CREATE THE FIXED SIGNUP TRIGGER FUNCTION
CREATE OR REPLACE FUNCTION public.handle_new_user_signup()
RETURNS TRIGGER AS $$
DECLARE
    user_role TEXT;
    base_username TEXT;
BEGIN
    -- جلب الـ role وتعيين PATIENT كافتراضي
    user_role := COALESCE(NEW.raw_user_meta_data->>'role', 'PATIENT');
    
    -- تجهيز الـ base_username وتنظيفه
    base_username := COALESCE(
        NEW.raw_user_meta_data->>'username', 
        NEW.raw_user_meta_data->>'fullName', 
        SPLIT_PART(NEW.email, '@', 1)
    );

    -- إدخال البيانات في جدول Profiles
    INSERT INTO public.profiles (id, username, email, role, status)
    VALUES (
        NEW.id,
        LOWER(REGEXP_REPLACE(base_username, '\s+', '_', 'g')) || '_' || SUBSTRING(NEW.id::text FROM 1 FOR 4),
        NEW.email,
        user_role,
        'ACTIVE'
    );

    -- إدخال البيانات في الجداول الفرعية بناءً على الـ Role
    IF user_role = 'DOCTOR' THEN
        INSERT INTO public.doctors (id, specialty, license_number, experience_years)
        VALUES (
            NEW.id, 
            'General', 
            'PENDING_' || NEW.id::text, -- تم استخدام الـ id كامل لضمان عدم التكرار والـ Crash نهائياً
            0
        );
    ELSIF user_role = 'PATIENT' THEN
        INSERT INTO public.patients (id, date_of_birth)
        VALUES (
            NEW.id, 
            NULL -- تركه فارغ لكي يقوم المريض بتحديثه بنفسه بدلاً من تاريخ اليوم العشوائي
        );
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 5. RE-ATTACH THE TRIGGER
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user_signup();

-- 6. SECURITY & ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow users to read profiles" ON public.profiles;
DROP POLICY IF EXISTS "Allow users to update their own profile" ON public.profiles;

-- البوليسي الأولى: قراءة البروفايلات (مفتوحة لعمليات البحث وعرض الدكاترة في الـ Frontend)
CREATE POLICY "Allow users to read profiles"
ON public.profiles
FOR SELECT 
TO authenticated, anon 
USING (true);

-- البوليسي الثانية: التعديل (تضمن أمنياً إن كل مستخدم يعدل بيانات نفسه فقط)
CREATE POLICY "Allow users to update their own profile"
ON public.profiles
FOR UPDATE
TO authenticated
USING (auth.uid() = id)
WITH CHECK (auth.uid() = id);