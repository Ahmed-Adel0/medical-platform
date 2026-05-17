'use client'
import React, { use } from 'react'
import useUser from '../../../hooks/useGetUser';
import Avatar from '@/components/layout/navbar/_components/navbar-avatar';
import SignOutBtn from './_components/dashboard.signout';

function page() {
    const { user, isLoading, isError } = useUser();

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[80vh]">
                <div className="animate-pulse text-muted-foreground font-medium">
                    جاري تحميل لوحة التحكم...
                </div>
            </div>
        );
    }

    if (isError || !user) {
        return (
            <div className="flex items-center justify-center min-h-[80vh] text-destructive">
                حدث خطأ أثناء تحميل البيانات أو لم يتم تسجيل الدخول.
            </div>
        );
    }

    return (
        <div className="p-6 space-y-8 max-w-7xl mx-auto" dir="rtl">

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-6 bg-card rounded-2xl border border-border/60 shadow-sm">
                <div className="flex items-center gap-4">
                    <Avatar
                        imgUrl={user.avatar_url}
                        name={user.full_name || 'مستخدم'}
                        size={60}
                        role={user.role}
                        className="ring-4 ring-primary/10"
                    />
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            أهلاً بك، {user.username || 'يا هندسة'} 👋
                        </h1>
                        <p className="text-sm text-muted-foreground mt-1">
                            نوع الحساب: <span className="font-semibold text-primary">{user.role}</span>
                        </p>
                    </div>
                </div>

                {/* زر أكشن سريع ديناميكي حسب الدور */}
                <div className="shrink-0">
                    {user.role === 'DOCTOR' && (
                        <button className="bg-primary text-primary-foreground px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
                            عرض جدول العيادة اليوم
                        </button>
                    )}
                    {user.role === 'CLIENT' && (
                        <button className="bg-primary text-primary-foreground px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
                            حجز كشف جديد
                        </button>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                <div className="p-6 bg-card rounded-2xl border border-border/60 shadow-sm flex flex-col justify-between">
                    <div>
                        <h3 className="font-bold text-lg mb-4 text-foreground/90">بيانات الملف الطبي</h3>
                        {user.roleDetails ? (
                            <div className="space-y-2 text-sm text-muted-foreground">
                                {user.role === 'DOCTOR' && (
                                    <>
                                        <p>التخصص: <span className="text-foreground font-medium">{user.roleDetails.specialty || 'غير محدد'}</span></p>
                                        <p>سنوات الخبرة: <span className="text-foreground font-medium">{user.roleDetails.experience_years || 0} سنوات</span></p>
                                    </>
                                )}
                                {user.role === 'CLIENT' && (
                                    <>
                                        <p>تاريخ الميلاد: <span className="text-foreground font-medium">{user.roleDetails.date_of_birth || 'غير محدد'}</span></p>
                                        <p>فصيلة الدم: <span className="text-foreground font-medium">{user.roleDetails.blood_type || 'غير معروفة'}</span></p>
                                    </>
                                )}
                            </div>
                        ) : (
                            <p className="text-sm text-muted-foreground italic">لا توجد تفاصيل إضافية مسجلة بعد.</p>
                        )}
                    </div>
                </div>

                <div className="p-6 bg-card rounded-2xl border border-border/60 shadow-sm">
                    <h3 className="font-bold text-lg mb-2 text-foreground/90">النشاط الأخير</h3>
                    <div className="h-24 flex items-center justify-center border border-dashed rounded-xl border-border text-xs text-muted-foreground">
                        {user.role === 'DOCTOR' ? 'لا توجد استشارات قادمة اليوم' : 'لا توجد مواعيد محجوزة حالياً'}
                    </div>
                </div>

                <div className="p-6 bg-card rounded-2xl border border-border/60 shadow-sm md:col-span-2 lg:col-span-1">
                    <h3 className="font-bold text-lg mb-2 text-foreground/90">تنبيهات المنصة</h3>
                    <div className="p-3 bg-primary/5 rounded-xl border border-primary/10 text-xs text-primary leading-relaxed">
                        تأكد من مراجعة وتحديث بياناتك بانتظام لضمان دقة السجل الطبي الرقمي الخاص بك.
                    </div>
                </div>

            </div>

            <SignOutBtn />
        </div>
    )
}

export default page