'use client';
import { useLocale } from "next-intl";

interface Service {
    id: string;
    name_ar: string;
    name_en: string;
    [key: string]: any;
}

export const useLocalizedServices = (data: Service[] | undefined) => {
    const locale = useLocale();

    const localizedServices = data?.map(item => ({
        ...item,
        name: locale === 'ar' ? (item.name_ar || item.name_en) : (item.name_en || item.name_ar)
    })) || [];

    return { services: localizedServices };
};