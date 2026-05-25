-- ============================================================
-- RESET — بيمسح كل الداتا والمستخدمين
-- ⚠️ بيمسح DATA بس — مش بيمسح الجداول أو الـ triggers
-- ============================================================


-- 1. وقف الـ auth trigger مؤقتاً عشان الـ TRUNCATE متعملش loop
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;


-- 2. مسح كل داتا الجداول (CASCADE بيتعامل مع الـ FK تلقائياً)
TRUNCATE TABLE public.bookings          RESTART IDENTITY CASCADE;
TRUNCATE TABLE public.doctor_schedules  RESTART IDENTITY CASCADE;
TRUNCATE TABLE public."Testimonials"    RESTART IDENTITY CASCADE;
TRUNCATE TABLE public.medical_services  RESTART IDENTITY CASCADE;
TRUNCATE TABLE public.departments       RESTART IDENTITY CASCADE;
TRUNCATE TABLE public.patients          RESTART IDENTITY CASCADE;
TRUNCATE TABLE public.doctors           RESTART IDENTITY CASCADE;
TRUNCATE TABLE public.profiles          RESTART IDENTITY CASCADE;


-- 3. مسح كل مستخدمين Supabase Auth (sessions, tokens, users)
TRUNCATE TABLE auth.refresh_tokens  CASCADE;
TRUNCATE TABLE auth.mfa_amr_claims  CASCADE;
TRUNCATE TABLE auth.mfa_challenges  CASCADE;
TRUNCATE TABLE auth.mfa_factors     CASCADE;
TRUNCATE TABLE auth.sessions        CASCADE;
TRUNCATE TABLE auth.identities      CASCADE;
TRUNCATE TABLE auth.users           CASCADE;


-- 4. إعادة تفعيل الـ auth trigger
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user_signup();


-- ✅ خلص — الجداول فاضية، الـ schema سليم، الـ trigger شغال تاني