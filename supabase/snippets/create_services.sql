TRUNCATE TABLE public.medical_services CASCADE;

INSERT INTO public.medical_services (name_en, name_ar, price, duration_minutes, is_active) VALUES
('General Consultation', 'كشف عام', 300.00, 20, true),
('Follow-up Visit', 'استشارة', 150.00, 15, true),
('Specialist Consultation', 'كشف أخصائي', 500.00, 30, true),
('Dental Cleaning', 'تنظيف أسنان', 450.00, 45, true),
('Teeth Whitening', 'تبييض أسنان', 1200.00, 60, true),
('Cardiology Checkup', 'فحص قلب متخصص', 800.00, 40, true),
('Pediatric Exam', 'كشف أطفال', 350.00, 25, true),
('Dermatology Session', 'جلسة جلدية وتجميل', 600.00, 30, true),
('Physiotherapy Session', 'جلسة علاج طبيعي', 400.00, 45, true);