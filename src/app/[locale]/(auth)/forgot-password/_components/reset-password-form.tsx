'use client';

import { useEffect, useState } from 'react';
import { supabaseBrowser } from '@/lib/api/client';
import { toast } from 'sonner';
import { useRouter } from '@/i18n/navigation';
import { Loader2 } from 'lucide-react';

// هذه الصفحة على المسار: /reset-password
// Supabase بيعمل redirect ليها بعد الضغط على لينك الإيميل
// مع access_token في الـ URL hash تلقائياً

export default function ResetPasswordPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const {
      data: { subscription },
    } = supabaseBrowser.auth.onAuthStateChange((event, session) => {
      console.log('event:', event, 'session:', session);
      if (event === 'SIGNED_IN' && session) {
        setReady(true);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (password.length < 6) {
      toast.error('كلمة المرور لازم تكون 6 أحرف على الأقل');
      return;
    }
    if (password !== confirm) {
      toast.error('كلمتا المرور غير متطابقتين');
      return;
    }

    setLoading(true);
    const { error } = await supabaseBrowser.auth.updateUser({ password });
    setLoading(false);

    if (error) {
      toast.error(error.message);
      return;
    }

    toast.success('تم تغيير كلمة المرور بنجاح');
    router.push('/login');
  }

  if (!ready) {
    return (
      <div className="bg-background flex min-h-screen items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="text-primary h-8 w-8 animate-spin" />
          <p className="text-muted-foreground text-sm">
            جاري التحقق من الرابط...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background flex min-h-screen items-center justify-center px-4">
      <div className="border-border bg-card w-full max-w-md rounded-2xl border p-8 shadow-sm">
        <div className="border-border mb-6 border-b pb-4">
          <h1 className="text-foreground text-xl font-bold">
            تعيين كلمة مرور جديدة
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">
            أدخل كلمة المرور الجديدة وتأكيدها
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-foreground mb-1.5 block text-sm font-medium">
              كلمة المرور الجديدة
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="********"
              className="border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-primary w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none"
            />
          </div>

          <div>
            <label className="text-foreground mb-1.5 block text-sm font-medium">
              تأكيد كلمة المرور
            </label>
            <input
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="********"
              className="border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-primary w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-primary text-primary-foreground hover:bg-primary/90 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-medium transition-colors disabled:opacity-60"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            حفظ كلمة المرور
          </button>
        </form>
      </div>
    </div>
  );
}
