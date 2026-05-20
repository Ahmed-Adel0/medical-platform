-- 1. DROP EXISTING TABLES IN CORRECT ORDER (To avoid constraint errors)
DROP TABLE IF EXISTS public.doctor_schedules CASCADE;
DROP TABLE IF EXISTS public.bookings CASCADE;
DROP TABLE IF EXISTS public.medical_services CASCADE; -- إضافة حذف جدول الخدمات لو موجود
DROP TABLE IF EXISTS public.patients CASCADE;
DROP TABLE IF EXISTS public.doctors CASCADE;
DROP TABLE IF EXISTS public.profiles CASCADE;

-- 2. CREATE BASE PROFILES TABLE
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    role TEXT NOT NULL CONSTRAINT text_role_check CHECK (role IN ('PATIENT', 'DOCTOR', 'ADMIN', 'RECEPTIONIST')),
    status TEXT NOT NULL DEFAULT 'ACTIVE' CONSTRAINT text_status_check CHECK (status IN ('PENDING', 'ACTIVE', 'SUSPENDED')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 3. CREATE DOCTORS TABLE
CREATE TABLE public.doctors (
    id UUID PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
    specialty TEXT NOT NULL DEFAULT 'General',
    license_number TEXT UNIQUE NOT NULL,
    experience_years INTEGER NOT NULL DEFAULT 0 CONSTRAINT check_exp_years CHECK (experience_years >= 0),
    bio TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 4. CREATE PATIENTS TABLE
CREATE TABLE public.patients (
    id UUID PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
    date_of_birth DATE,
    blood_type TEXT CONSTRAINT check_blood_type CHECK (blood_type IN ('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 5. NEW: CREATE MEDICAL SERVICES TABLE (جدول إدارة الخدمات الطبية للعيادة)
CREATE TABLE public.medical_services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name_en TEXT NOT NULL UNIQUE,          -- مثال: 'Consultation'
    name_ar TEXT NOT NULL UNIQUE,          -- مثال: 'كشف عام'
    price NUMERIC(10, 2) NOT NULL,         -- سعر الخدمة
    duration_minutes INT DEFAULT 30 CONSTRAINT check_service_duration CHECK (duration_minutes >= 5),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 6. CREATE DOCTOR SCHEDULES TABLE (جدول مواعيد الأطباء المتاحة)
CREATE TABLE public.doctor_schedules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    doctor_id UUID REFERENCES public.doctors(id) ON DELETE CASCADE NOT NULL,
    day_of_week TEXT NOT NULL CONSTRAINT check_day_of_week CHECK (day_of_week IN ('SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY')),
    start_time TIME NOT NULL, -- وقت بداية الشيفت "16:00:00"
    end_time TIME NOT NULL,   -- وقت نهاية الشيفت "20:00:00"
    slot_duration INTEGER NOT NULL DEFAULT 30 CONSTRAINT check_slot_duration CHECK (slot_duration >= 5), -- مدة الكشف بالدقائق
    is_active BOOLEAN NOT NULL DEFAULT TRUE, -- لتعطيل اليوم مؤقتاً في الإجازات
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    
    -- قيد يمنع إنشاء شيفتين لنفس الدكتور في نفس اليوم من الأسبوع
    CONSTRAINT unique_doctor_day_schedule UNIQUE (doctor_id, day_of_week)
);

-- 7. CREATE BOOKINGS TABLE (مع دعم حقل الـ service كـ TEXT صريح والملاحظات)
CREATE TABLE public.bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    patient_id UUID REFERENCES public.patients(id) ON DELETE CASCADE NOT NULL, 
    doctor_id UUID REFERENCES public.doctors(id) ON DELETE CASCADE NOT NULL,  
    name TEXT NOT NULL,                     -- اسم المريض وقت الحجز
    phone TEXT NOT NULL,                    -- رقم هاتف المريض
    service TEXT NOT NULL,                  -- اسم الخدمة كـ TEXT صريح متوافق 100% مع السكيما والـ Mapper بتوعك
    booking_date DATE NOT NULL,             -- تاريخ اليوم فقط (YYYY-MM-DD)
    time_slot TEXT NOT NULL,                -- الساعة المحددة للحجز (مثل "16:30")
    notes TEXT,                             -- حقل الملاحظات الطبية أو الشكوى الحاليّة
    status TEXT DEFAULT 'PENDING' CONSTRAINT booking_status_check CHECK (status IN ('PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 8. THE MAGICAL PREVENT OVERBOOKING INDEX
CREATE UNIQUE INDEX unique_active_doctor_booking_slot 
ON public.bookings (doctor_id, booking_date, time_slot) 
WHERE status IN ('PENDING', 'CONFIRMED');

-- 9. REUSE THE AUTOMATIC UPDATED_AT TRIGGER FUNCTION
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 10. ATTACH TRIGGERS TO ALL TABLES (بما فيهم جدول الخدمات الجديد)
CREATE TRIGGER set_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER set_doctors_updated_at BEFORE UPDATE ON public.doctors FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER set_patients_updated_at BEFORE UPDATE ON public.patients FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER set_medical_services_updated_at BEFORE UPDATE ON public.medical_services FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER set_doctor_schedules_updated_at BEFORE UPDATE ON public.doctor_schedules FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER set_bookings_updated_at BEFORE UPDATE ON public.bookings FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();