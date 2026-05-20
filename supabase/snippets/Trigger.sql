CREATE OR REPLACE FUNCTION public.handle_new_user_signup()
RETURNS TRIGGER AS $$
DECLARE
    user_role TEXT;
BEGIN
    -- جلب الـ role وتعيين PATIENT كافتراضي
    user_role := COALESCE(NEW.raw_user_meta_data->>'role', 'PATIENT');

    -- 1. إدخال البيانات في جدول Profiles الأساسي
    INSERT INTO public.profiles (id, username, email, role, status)
    VALUES (
        NEW.id,
        COALESCE(
            NEW.raw_user_meta_data->>'username', 
            NEW.raw_user_meta_data->>'fullName', 
            SPLIT_PART(NEW.email, '@', 1)
        ) || '_' || SUBSTRING(NEW.id::text FROM 1 FOR 4),
        NEW.email,
        user_role,
        'ACTIVE'
    );

    -- 2. إدخال البيانات في الجداول الفرعية بناءً على الـ Role
    IF user_role = 'DOCTOR' THEN
        INSERT INTO public.doctors (id, specialty, license_number, experience_years)
        VALUES (
            NEW.id, 
            'General', 
            'PENDING_' || gen_random_uuid(), -- استخدام UUID عشوائي لمنع تكرار رقم الرخصة نهائياً
            0
        );
        
    ELSIF user_role = 'PATIENT' THEN
        INSERT INTO public.patients (id, date_of_birth)
        VALUES (
            NEW.id, 
            NULL -- جعل تاريخ الميلاد فارغ حتى يقوم المريض بتحديثه بنفسه
        );
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- إعادة إنشاء التريجر للتأكيد
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user_signup();