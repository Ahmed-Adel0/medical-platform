# دليل مطور الخلفية (Backend Integration Guide) - منصة الرعاية الطبية

هذا الملف عبارة عن دليل شامل وتوصيف فني لما تم تنفيذه في واجهة المستخدم (UI) لمنصة المراكز الطبية والموقع الطبي الخاص بـ **Phase 2**، وتوضيح كيفية هيكلة المشروع لتسهيل عملية ربط الواجهة الخلفية (Backend) القائمة على **Supabase**.

---

## 1. مطابقة التنفيذ مع الخطة (Phase 2)

تم تصميم وتطوير واجهات المستخدم لتغطي متطلبات خطة العمل بالكامل، وتفصيلها كالتالي:

| المتطلب في خطة العمل | حالة التنفيذ في الواجهة (UI) | مكان الملف / المكون الرئيسي |
| :--- | :--- | :--- |
| **الموقع العام (Public Website)** | منتهي بالكامل وثنائي اللغة (عربي/إنجليزي)، يدعم الوضعين الداكن والمضيء، ويعرض بيانات الأطباء، والخدمات، وحجز المواعيد. | `src/app/[locale]/(main)/page.tsx` |
| **قسم الآراء والتقييمات الديناميكي** | منتهي كـ UI مع ميزة تصفية الآراء، واستعراض تقييمات المرضى، وحذف المراجعات المزعجة (Spam). | `src/app/[locale]/(main)/dashboard/reviews/page.tsx` |
| **قسم العيادات (Clinics Module)** | تم بناء لوحة تحكم كاملة لإدارة العيادات (إضافة، تعديل، حذف، واستعراض العيادات وقائمة تخصصاتها). | `src/app/[locale]/(main)/dashboard/clinics/page.tsx` |
| **قسم الأطباء (Doctors Module)** | واجهة متكاملة لإضافة وتعديل بيانات الأطباء، بما يشمل التخصص، السيرة الذاتية، الصورة، ومواعيد العمل الأسبوعية. | `src/app/[locale]/(main)/dashboard/doctors/page.tsx` |
| **نظام الحجوزات (Booking Form)** | نموذج الحجز يشمل الحقول المطلوبة (الاسم، الهاتف، البريد الإلكتروني الاختياري، العيادة، الطبيب الاختياري، التاريخ، والوقت). | `src/app/[locale]/(main)/_components/form/Booking.tsx` |
| **تحويل الحجوزات لواتساب** | تم بناء خطوة إرسال وتأكيد الحجز فوراً عبر تحويل المستخدم إلى رابط WhatsApp مُهيأ بالنص الكامل وتفاصيل الحجز. | `src/app/[locale]/(main)/_components/form/hooks/useWhatsApp.ts` |
| **حالات الحجز (Booking Status)** | الواجهة تدعم بالكامل الحالات المطلوبة: `Pending`, `Confirmed`, `Completed`, `Cancelled` بالإضافة إلى `Rescheduled`. | `src/components/dashboard/widgets/StatusBadge.tsx` |
| **لوحة تحكم الرئيسة (Dashboard Overview)** | تعرض إحصائيات للمرضى، الحجوزات اليومية، الأقسام، الرسوم البيانية لتوزيع المواعيد، وجدول الحجوزات الأخيرة. | `src/app/[locale]/(main)/dashboard/page.tsx` |
| **التحليلات (Analytics Page)** | ميزة التحليلات تم بناؤها لعرض معدلات التحويل، إجمالي الحجوزات، والعيادات الأكثر طلباً ومصادر الزيارات. | `src/app/[locale]/(main)/dashboard/analytics/page.tsx` |
| **حسابات المستخدمين (Auth)** | صفحات التسجيل، تسجيل الدخول، واستعادة كلمة المرور مهيأة بالكامل للربط مع Supabase Auth. | `src/app/[locale]/(auth)` |

---

## 2. حالة ربط الواجهة الخلفية (Backend Readiness)

تم تصميم الكود البرمجي ليكون **منتظراً لربط الباك إيند بالكامل** دون الحاجة لإعادة هيكلة الواجهات. يوضح التالي البنية الفنية الحالية:

1. **إعدادات Supabase المسبقة**:
   * تم توفير عملاء Supabase للبيئة الخاصة بالمتصفح والسيرفر داخل مجلد `src/lib/api/` (باستخدام `@supabase/ssr`).
   * تم بناء هوك مخصص `useGetUser.ts` داخل `src/app/[locale]/hooks/useGetUser.ts` يقوم بجلب بيانات جلسة المستخدم الحالية من Supabase Auth، ثم يستعلم عن الملف الشخصي للمستخدم من جدول `profiles` وجدول تفاصيل الدور المناسب له (`patients`, `doctors`, `admins`).

2. **تجهيز البيانات الوهمية (Mock Data)**:
   * تم إسناد جميع الواجهات ولوحات التحكم (الحجوزات، العيادات، الأطباء، الآراء، والخدمات) إلى حالات محليّة (React `useState`) محملة مسبقاً من ملف `src/lib/mock/dashboard.mock.ts`.
   * **لإتمام عملية الربط**: يحتاج مطور الباك إيند فقط إلى استبدال الحالات المحلية (`useState`) ومحاكاة التعديل الفوري بالاستدعاءات الفعلية لقاعدة البيانات عبر هوكس الاستعلام (مثل استخدام `@tanstack/react-query` أو استدعاءات `supabaseBrowser` مباشرة).

---

## 3. هيكل قاعدة البيانات المطلوب (Recommended Supabase Schema)

بمراجعة كود الـ SQL الحالي في المشروع، تبين وجود جداول التعريف بالمستخدمين فقط (`profiles` و `doctors` و `patients`). لتشغيل كامل ميزات لوحة التحكم والحجوزات، يجب على مطور الخلفية تنفيذ جداول العيادات، الخدمات، الحجوزات، والآراء.

فيما يلي كود الـ **SQL** الموصى به لإنشاء الجداول المتبقية وربطها مع الهيكل القائم:

```sql
-- ==========================================
-- 1. جدول العيادات (Clinics)
-- ==========================================
CREATE TABLE IF NOT EXISTS public.clinics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    address TEXT NOT NULL,
    phone TEXT NOT NULL,
    image TEXT,
    manager_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    specialties TEXT[] NOT NULL DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- ربط جدول الأطباء الحالي بالعيادة
ALTER TABLE public.doctors 
ADD COLUMN IF NOT EXISTS clinic_id UUID REFERENCES public.clinics(id) ON DELETE SET NULL;

-- ==========================================
-- 2. جدول الخدمات الطبية (Services)
-- ==========================================
CREATE TABLE IF NOT EXISTS public.services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    description TEXT,
    icon TEXT DEFAULT 'sparkles',
    price NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
    duration INTEGER NOT NULL, -- المدة بالدقائق
    clinic_id UUID REFERENCES public.clinics(id) ON DELETE CASCADE NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- ==========================================
-- 3. جدول الحجوزات (Bookings)
-- ==========================================
CREATE TABLE IF NOT EXISTS public.bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    patient_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    doctor_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    clinic_id UUID REFERENCES public.clinics(id) ON DELETE CASCADE NOT NULL,
    service_id UUID REFERENCES public.services(id) ON DELETE CASCADE NOT NULL,
    booking_date DATE NOT NULL,
    booking_time TEXT NOT NULL, -- مثل "10:00"
    status TEXT NOT NULL DEFAULT 'pending' 
        CONSTRAINT text_booking_status_check CHECK (
            status IN ('pending', 'confirmed', 'completed', 'cancelled', 'rescheduled')
        ),
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- ==========================================
-- 4. جدول التقييمات والآراء (Reviews)
-- ==========================================
CREATE TABLE IF NOT EXISTS public.reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    patient_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    doctor_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    clinic_id UUID REFERENCES public.clinics(id) ON DELETE CASCADE NOT NULL,
    rating INTEGER NOT NULL CONSTRAINT check_rating CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    status TEXT NOT NULL DEFAULT 'pending'
        CONSTRAINT text_review_status_check CHECK (
            status IN ('pending', 'approved', 'rejected')
        ),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- ==========================================
-- 5. تفعيل التحديث التلقائي للوقت (Triggers)
-- ==========================================
CREATE TRIGGER set_clinics_updated_at BEFORE UPDATE ON public.clinics FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER set_services_updated_at BEFORE UPDATE ON public.services FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER set_bookings_updated_at BEFORE UPDATE ON public.bookings FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER set_reviews_updated_at BEFORE UPDATE ON public.reviews FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ==========================================
-- 6. سياسات الحماية ومستوى الصلاحيات (RLS Policies)
-- ==========================================
ALTER TABLE public.clinics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

-- العيادات والخدمات: للجميع قراءة، وللأدمن فقط الصلاحية الكاملة
CREATE POLICY "Allow read access for all users" ON public.clinics FOR SELECT USING (true);
CREATE POLICY "Allow full access for admin users on clinics" ON public.clinics 
    USING (EXISTS (SELECT 1 FROM public.profiles WHERE profiles.id = auth.uid() AND profiles.role = 'ADMIN'));

CREATE POLICY "Allow read access for services" ON public.services FOR SELECT USING (true);
CREATE POLICY "Allow full access for admin users on services" ON public.services 
    USING (EXISTS (SELECT 1 FROM public.profiles WHERE profiles.id = auth.uid() AND profiles.role = 'ADMIN'));

-- الحجوزات: المريض يرى ويحجز لنفسه، الطبيب يرى حجوزاته، الأدمن والاستقبال لهم صلاحيات كاملة
CREATE POLICY "Patients can see their own bookings" ON public.bookings FOR SELECT
    USING (patient_id = auth.uid());
CREATE POLICY "Patients can create bookings" ON public.bookings FOR INSERT
    WITH CHECK (patient_id = auth.uid());
CREATE POLICY "Doctors can see assigned bookings" ON public.bookings FOR SELECT
    USING (doctor_id = auth.uid());
CREATE POLICY "Admins and Receptionists have full access to bookings" ON public.bookings
    USING (EXISTS (
        SELECT 1 FROM public.profiles 
        WHERE profiles.id = auth.uid() AND profiles.role IN ('ADMIN', 'RECEPTIONIST')
    ));

-- التقييمات: الجميع يرى التقييمات المعتمدة فقط، المريض يضيف تقييمه الخاص، والأدمن يدير الحالة
CREATE POLICY "Anyone can see approved reviews" ON public.reviews FOR SELECT
    USING (status = 'approved');
CREATE POLICY "Patients can write reviews" ON public.reviews FOR INSERT
    WITH CHECK (patient_id = auth.uid());
CREATE POLICY "Admins and Receptionists have full access to reviews" ON public.reviews
    USING (EXISTS (
        SELECT 1 FROM public.profiles 
        WHERE profiles.id = auth.uid() AND profiles.role IN ('ADMIN', 'RECEPTIONIST')
    ));
```

---

## 4. شرح تفصيلي لهيكل الملفات والمجلدات

تم تنظيم ملفات المشروع لتسهيل التطوير المستقبلي والتوطين (i18n):

```bash
src/
├── app/
│   └── [locale]/                 # المجلد الرئيسي للموقع ويدعم اللغات (عربي/إنجليزي)
│       ├── (auth)/               # صفحات المصادقة (تسجيل دخول، تسجيل حساب، استرجاع كلمة المرور)
│       │   ├── login/
│       │   ├── register/
│       │   └── forgot-password/
│       ├── (main)/               # الصفحات العامة ولوحة التحكم
│       │   ├── dashboard/        # الواجهات والصفحات الخاصة بلوحة التحكم
│       │   │   ├── analytics/    # صفحة تقارير الأداء ومصادر حركة الزوار ورسم المخططات البيانية
│       │   │   ├── bookings/     # جدول إدارة وتصفية الحجوزات والتحكم بحالاتها وتغيير المواعيد
│       │   │   ├── clinics/      # واجهة إدارة بيانات ومراكز العيادات وربط مدراء العيادات
│       │   │   ├── doctors/      # واجهة إدارة الأطباء وتحديث التخصص والنبذة وجداول العمل الأسبوعية
│       │   │   ├── patients/     # واجهة عرض المرضى وملخص زياراتهم الطبية
│       │   │   ├── reviews/      # واجهة إدارة تقييمات المرضى والمراجعة واعتماد أو حذف السبام
│       │   │   ├── services/     # واجهة إدارة الخدمات الطبية، تحديد السعر، ومدة الكشف وتفعيل الخدمة
│       │   │   ├── p/            # واجهة لوحة تحكم المريض (عرض المواعيد، الملف الصحي، والتقارير)
│       │   │   ├── r/            # واجهة لوحة تحكم موظف الاستقبال (Receptionist)
│       │   │   ├── page.tsx      # الصفحة الرئيسية للوحة التحكم (لوحة الإحصائيات العامة)
│       │   │   └── layout.tsx    # الهيكل والتصميم الأساسي للوحة التحكم
│       │   ├── page.tsx          # الصفحة الرئيسية للموقع العام (Landing Page)
│       │   └── layout.tsx        # التنسيق العام للموقع
│       ├── hooks/
│       │   └── useGetUser.ts     # الهوك المخصص للاتصال بجلسة Supabase Auth وجلب بيانات الحساب
│       └── layout.tsx
├── components/
│   ├── dashboard/                # المكونات والـ Widgets الخاصة بلوحة التحكم
│   │   ├── layout/               # الهيدر، الشريط الجانبي (Sidebar)، وجسم الصفحة لوحة التحكم
│   │   └── widgets/              # الأدوات المساعدة: الرسوم البيانية، جدول البيانات، شارات الحالات
│   ├── layout/                   # شريط التنقل العلوي والتذييل للموقع الرئيسي
│   ├── providers/                # مزودي الخدمة (Theme Provider, React Query Provider)
│   └── ui/                       # مكونات النظام الشائعة (Shadcn UI مثل الأزرار والمدخلات وغيرها)
├── i18n/                         # ملفات التهيئة للغات والتنقل
├── lib/
│   ├── api/                      # الاتصال بـ Supabase (سيرفر ومتصفح)
│   └── mock/
│       └── dashboard.mock.ts     # ملف البيانات الوهمية المستعملة في لوحة التحكم بأكملها
└── types/
    └── dashboard.ts              # واجهات TypeScript لتعريف هياكل بيانات الحجوزات والأطباء والتقييمات
```

---

## 5. مراجعة النواقص والملاحظات الفنية للمراجعة المشتركة

عند البدء في مراجعة الكود البرمجي معاً والتحضير لربط الباك إيند، يرجى مراعاة النقاط التالية:

1. **التحقق من جداول ومواعيد العمل للأطباء**:
   * حالياً تم تخزين جدول مواعيد الأطباء كـ JSON Array في الكود البرمجي. يجب التوافق حول ما إذا كان سيتم تخزينه في قاعدة البيانات كـ JSONB أو كجدول منفصل لإدارة فترات المواعيد وتجنب التعارض.

2. **نظام الإشعارات المباشر على واتساب**:
   * نموذج الحجز في الصفحة الرئيسية يوجه المريض حالياً عبر رابط `wa.me` لإرسال رسالة يدوية لتأكيد الحجز.
   * **للتطوير المستقبلي**: إذا رغبتم في إرسال نوتيفيكيشن تلقائي عند تغيير الحالة من لوحة التحكم (مثلاً عند التغيير لـ `Confirmed` أو `Cancelled`)، سيتعين دمج منصة وسيطة لإرسال رسائل WhatsApp API (مثل Twilio أو UltraMsg) عبر **Supabase Edge Functions**.

3. **لوحة الاستقبال (Receptionist Dashboard)**:
   * الملف `src/app/[locale]/(main)/dashboard/r/page.tsx` هو حالياً عبارة عن واجهة بسيطة (Placeholder). بما أن صلاحية الاستقبال تدير الحجوزات والعملاء، يمكن توجيههم لصفحات `/dashboard/bookings` و `/dashboard/patients` اللتين تم بناؤهما بالفعل، أو تخصيص لوحة تحكم مبسطة لهم هنا.

4. **توطين اللغات لبيانات مدخلات المستخدم**:
   * الكود مهيأ لترجمة نصوص الواجهات عبر ملفات اللغة `ar.json` و `en.json`. بالنسبة للنصوص المخزنة في قاعدة البيانات (مثل أسماء العيادات وأسماء الأطباء)، يجب تحديد ما إذا كان سيتم تخزينها باللغتين في الأعمدة (على سبيل المثال: `name_ar` و `name_en`) أم بلغة واحدة.

---
**مستعدون لمراجعة الكود خطوة بخطوة للبدء في ربط الواجهة الخلفية وضمان جاهزية النظام للإطلاق الفعلي!**
