'use client';

import { DesktopMenu } from './_components/desktop-menu';
import { MobileMenu } from './_components/mobile-menu';
import { Link, useRouter } from '@/i18n/navigation';
import { LanguageSwitcher } from './_components/language-switcher';
import { useTranslations } from 'next-intl';
import { ModeToggle } from '@/components/shared/mode-toggle';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import useUser from '@/app/[locale]/hooks/useGetUser';
import Avatar from '@/components/layout/navbar/_components/navbar-avatar';
import { Search, X, Stethoscope, ChevronRight } from 'lucide-react';
import { useState, useEffect, useRef, useCallback } from 'react';
import { supabaseBrowser } from '@/lib/api/client';

interface DoctorResult {
  id: string;
  full_name: string | null;
  img_url: string | null;
  username: string;
  doctors: any;
}

export default function Navbar({ initialUser }: { initialUser?: any }) {
  const authT = useTranslations('auth');
  const { user, isLoading } = useUser(initialUser);
  const router = useRouter();

  const isLoggedIn = !isLoading && !!user;
  const isGuest = !isLoading && !user;

  const dashboardHref =
    user?.role === 'ADMIN' || user?.role === 'RECEPTIONIST'
      ? '/dashboard/r'
      : '/dashboard/p';

  // ─── Search state ─────────────────────────────────────────────────────────
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<DoctorResult[]>([]);
  const [searching, setSearching] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Open search
  const openSearch = () => {
    setSearchOpen(true);
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const closeSearch = () => {
    setSearchOpen(false);
    setQuery('');
    setResults([]);
  };

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        closeSearch();
      }
    };
    if (searchOpen) document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [searchOpen]);

  // Debounced search
  const doSearch = useCallback(async (q: string) => {
    if (!q.trim() || q.length < 2) {
      setResults([]);
      return;
    }
    setSearching(true);
    try {
      const { data, error } = await supabaseBrowser
        .from('profiles')
        .select('id, full_name, img_url, username, doctors(specialty, specialties, department_id)')
        .eq('role', 'DOCTOR')
        .or(`full_name.ilike.%${q}%,username.ilike.%${q}%`)
        .limit(6);

      if (!error && data) {
        setResults(data as DoctorResult[]);
      }
    } catch (e) {
      console.error('Search error:', e);
    } finally {
      setSearching(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => doSearch(query), 300);
    return () => clearTimeout(timer);
  }, [query, doSearch]);

  const handleResultClick = (doctorId: string) => {
    closeSearch();
    router.push(`/doctors/${doctorId}` as any);
  };

  // ─────────────────────────────────────────────────────────────────────────
  return (
    <header className="pointer-events-none fixed top-4 z-50 w-full px-4 xl:px-20">
      <div className="border-border/50 bg-background/70 hover:border-primary/20 pointer-events-auto container mx-auto flex items-center justify-between rounded-full border px-5 py-1.5 shadow-lg backdrop-blur-md transition-all duration-300 hover:shadow-xl">
        {/* Logo */}
        <div className="flex items-center">
          <Link
            href="/"
            className="group flex items-center transition-opacity hover:opacity-90"
          >
            <Image
              src="/assets/images/logo.png"
              alt="CMed"
              width={120}
              height={40}
              className="h-8 w-auto object-contain sm:h-9"
              priority
            />
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="bg-secondary/5 border-border/30 mx-8 hidden flex-1 items-center justify-center rounded-full border px-6 py-1.5 lg:flex">
          <DesktopMenu />
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* ── Search Button / Expanded Search ── */}
          <div ref={dropdownRef} className="relative">
            {!searchOpen ? (
              <button
                onClick={openSearch}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border/40 bg-secondary/5 text-muted-foreground transition-colors hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
                aria-label="بحث في الأطباء"
              >
                <Search size={16} />
              </button>
            ) : (
              <div className="flex items-center gap-1">
                <div className="relative">
                  <Search
                    size={14}
                    className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="ابحث عن طبيب..."
                    className="h-9 w-48 rounded-full border border-border/60 bg-background ps-8 pe-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/20 lg:w-60"
                    onKeyDown={(e) => e.key === 'Escape' && closeSearch()}
                  />
                </div>
                <button
                  onClick={closeSearch}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground"
                >
                  <X size={14} />
                </button>
              </div>
            )}

            {/* ── Results Dropdown ── */}
            {searchOpen && query.length >= 2 && (
              <div className="absolute end-0 top-full mt-2 w-72 overflow-hidden rounded-2xl border border-border/60 bg-card shadow-xl shadow-black/10 backdrop-blur-md">
                {searching ? (
                  <div className="flex items-center justify-center gap-2 py-6 text-sm text-muted-foreground">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                    جاري البحث...
                  </div>
                ) : results.length === 0 ? (
                  <div className="flex flex-col items-center gap-2 py-6 text-center">
                    <Stethoscope size={24} className="text-muted-foreground/40" />
                    <p className="text-sm text-muted-foreground">لم يتم العثور على نتائج</p>
                    <p className="text-xs text-muted-foreground/60">جرب بحثاً مختلفاً</p>
                  </div>
                ) : (
                  <ul className="py-1.5">
                    {results.map((doc) => {
                      const name = doc.full_name || doc.username;
                      const specialty =
                        doc.doctors?.specialty ||
                        doc.doctors?.specialties?.[0] ||
                        null;
                      return (
                        <li key={doc.id}>
                          <button
                            onClick={() => handleResultClick(doc.id)}
                            className="flex w-full items-center gap-3 px-4 py-3 text-start transition-colors hover:bg-accent group"
                          >
                            {doc.img_url ? (
                              <img
                                src={doc.img_url}
                                alt={name}
                                className="h-9 w-9 shrink-0 rounded-full object-cover border border-border"
                              />
                            ) : (
                              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20">
                                {name.slice(0, 2).toUpperCase()}
                              </div>
                            )}
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                                {name}
                              </p>
                              {specialty && (
                                <p className="truncate text-xs text-muted-foreground">
                                  {specialty}
                                </p>
                              )}
                            </div>
                            <ChevronRight
                              size={14}
                              className="shrink-0 text-muted-foreground/50 group-hover:text-primary transition-colors rtl:rotate-180"
                            />
                          </button>
                        </li>
                      );
                    })}
                    <li className="border-t border-border/40 mt-1 pt-1 px-3 pb-2">
                      <Link
                        href="/about"
                        onClick={closeSearch}
                        className="flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-medium text-primary hover:bg-primary/5 transition-colors"
                      >
                        <Stethoscope size={12} />
                        عرض كل الأطباء
                      </Link>
                    </li>
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Loading state */}
          {isLoading && (
            <div className="mr-2 hidden items-center gap-2 lg:flex rtl:mr-0 rtl:ml-2">
              <div className="h-9 w-20 animate-pulse rounded-full bg-foreground/10" />
              <div className="h-9 w-28 animate-pulse rounded-full bg-foreground/10" />
            </div>
          )}

          {/* Guest: Login + Register */}
          {isGuest && (
            <div className="mr-2 hidden items-center gap-2 lg:flex rtl:mr-0 rtl:ml-2">
              <Button
                asChild
                variant="ghost"
                className="text-foreground hover:text-primary px-4 font-medium"
              >
                <Link href="/login">{authT('login.title')}</Link>
              </Button>
              <Button
                asChild
                className="rounded-full px-5 font-medium shadow-md"
              >
                <Link href="/register">{authT('login.signup')}</Link>
              </Button>
            </div>
          )}

          {/* Logged in: Avatar → Dashboard */}
          {isLoggedIn && (
            <Link
              href={dashboardHref}
              className="border-primary/20 bg-primary/5 text-primary hover:bg-primary/10 mr-2 hidden items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors lg:flex rtl:mr-0 rtl:ml-2"
            >
              <Avatar
                imgUrl={user?.img_url}
                name={user?.username}
                size={28}
                role={user?.role}
              />
              <span className="max-w-[100px] truncate">{user?.username}</span>
            </Link>
          )}

          <div className="bg-secondary/5 border-border/30 hidden items-center gap-3 rounded-full border p-1 lg:flex">
            <ModeToggle />
            <LanguageSwitcher />
          </div>

          {/* Mobile Nav */}
          <div className="bg-secondary/5 border-border/30 flex items-center rounded-full border p-1 lg:hidden">
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  );
}