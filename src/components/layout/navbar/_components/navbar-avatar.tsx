'use client'
import { Link } from '@/i18n/navigation'
import Image from 'next/image'

interface AvatarProps {
    imgUrl: string | null;
    name: string;
    role: string | 'PATIENT';
    size?: number;
    className?: string;
}

function Avatar({
    imgUrl,
    role,
    name = "User",
    size = 40,
    className = ""
}: AvatarProps) {

    const avatarInitials = name.trim().charAt(0).toUpperCase();
    const clientRouter = role.trim().charAt(0).toLocaleLowerCase()

    return (
        <Link
            href={`/dashboard/${clientRouter}`}
            className={`relative flex items-center justify-center rounded-full overflow-hidden shrink-0 bg-muted border border-border select-none ${className}`}
            style={{ width: size, height: size }}
        >
            {imgUrl ? (
                <Image
                    src={imgUrl}
                    alt={`${name}'s avatar`}
                    fill
                    sizes={`${size}px`}
                    className="object-cover"
                    priority={false}
                />
            ) : (
                <span
                    className="font-medium text-foreground text-center"
                    style={{ fontSize: size * 0.4 }}
                >
                    {avatarInitials}
                </span>
            )}
        </Link>
    )
}

export default Avatar