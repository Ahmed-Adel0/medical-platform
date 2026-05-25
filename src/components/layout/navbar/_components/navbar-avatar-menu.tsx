'use client'
import useLogin from '@/app/[locale]/(auth)/login/hooks/useLogin';
import useUser from '@/app/[locale]/hooks/useGetUser';
import { useRouter } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { Dispatch, SetStateAction } from 'react';


interface NavbarAvatarMenuProps {
    setMenuOpen: Dispatch<SetStateAction<boolean>>;
}

function NavbarAvatarMenu({ setMenuOpen }: NavbarAvatarMenuProps) {

    const { signOut } = useLogin();
    const { user } = useUser();
    const t = useTranslations('auth');
    const router = useRouter()
    const pathName = (user?.role === 'ADMIN' || user?.role === 'ADMIN') ? 'r' : user?.role.charAt(0).toLocaleLowerCase()

    return (
        <div className="bg-card absolute right-0 z-50 mt-2 w-48 overflow-hidden rounded-lg border shadow-lg">
            <div className="px-4 py-3 text-sm">
                <div className="font-medium">{user?.username}</div>
                <div className="text-muted-foreground text-xs">
                    {user?.role}
                </div>
            </div>
            <div className="border-t" />
            <div className="flex flex-col p-2">
                <button
                    onClick={() => {
                        setMenuOpen(false);
                        router.push(`/dashboard/${pathName}`);
                    }}
                    className="hover:bg-muted rounded px-3 py-2 text-left text-sm"
                >
                    {t.has?.('profile') ? t('profile' as any) : 'Profile'}
                </button>

                {user?.role === 'ADMIN' && (
                    <button
                        onClick={() => {
                            const current =
                                localStorage.getItem('assignedReceptionist') ||
                                '';
                            const val = prompt(
                                'Assign receptionist id/email',
                                current || '',
                            );
                            if (val !== null) {
                                localStorage.setItem('assignedReceptionist', val);
                                alert('Assigned receptionist updated');
                            }
                        }}
                        className="hover:bg-muted rounded px-3 py-2 text-left text-sm"
                    >
                        {t.has?.('assign_receptionist')
                            ? t('assign_receptionist' as any)
                            : 'Assign receptionist'}
                    </button>
                )}

                <button
                    onClick={() => {
                        setMenuOpen(false);
                        try {
                            signOut();
                        } catch (e) {
                            console.error(e);
                        }
                    }}
                    className="text-destructive hover:bg-muted rounded px-3 py-2 text-left text-sm"
                >
                    {t.has?.('logout') ? t('logout' as any) : 'Sign out'}
                </button>

            </div>
        </div>
    )
}

export default NavbarAvatarMenu
