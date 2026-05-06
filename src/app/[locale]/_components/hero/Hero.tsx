"use client";

import { useTranslations } from "next-intl";
import HeroTitle from "./_components/hero-title";
import HeroCTA from "./_components/hero-CTA";
import HeroImg from "./_components/hero-img";

export default function Hero() {
    const t = useTranslations("hero");

    return (
        <section className="relative lg:h-[calc(100vh-64px)] w-full flex items-center justify-center py-12 sm:py-16 lg:py-20 overflow-hidden bg-slate-50 dark:bg-zinc-950">
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[-15%] left-[-15%] w-[50%] h-[50%] rounded-full bg-blue-500/10 blur-[120px]" />
                <div className="absolute bottom-[-15%] right-[-15%] w-[50%] h-[50%] rounded-full bg-indigo-500/10 blur-[120px]" />
            </div>

            <div className="container mx-auto px-4 sm:px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
                    <div className="order-2 lg:order-1 flex flex-col items-center lg:items-start text-center lg:text-start space-y-6 sm:space-y-8">
                        <HeroTitle
                            name={t("name")}
                            title={t("title")}
                            description={t("description")}
                        />
                        <HeroCTA
                            primary={t("cta.primary")}
                            secondary={t("cta.secondary")}
                        />
                    </div>

                    <div className="order-1 lg:order-2 w-full flex justify-center lg:justify-end px-4 sm:px-0">
                        <HeroImg src="https://images.unsplash.com/photo-1712215544003-af10130f8eb3?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
                    </div>
                </div>
            </div>
        </section>
    );
}