"use client";
import { useTranslations } from "next-intl";
import HeroMainBg from "./_components/hero-main-bg";
import HeroCover from "./_components/hero-cover";
import HeroContent from "./_components/hero-content";
import { data } from "../../../../../../public/data/data";
import Section from "@/components/shared/section";
import Container from "@/components/shared/Container";

export default function Hero() {
    const t = useTranslations("doctor");
    const h = useTranslations("hero");
    const { img } = data.doctor;

    return (
        <Section className="relative w-full min-h-[100svh] overflow-hidden !py-0 !md:py-0 !md:pt-0">

            {/* ── Full-cover background image with gradient overlays ── */}
            <HeroCover src={img || '/assets/images/hero.avif'} />

            {/* ── SVG subtle dot/wave pattern on top of image ── */}
            <div className="absolute inset-0 z-10 pointer-events-none opacity-20">
                <HeroMainBg />
            </div>

            {/* ── Centred hero content ── */}
            <Container className="relative z-20 flex flex-col items-center justify-center min-h-[100svh] xl:px-20 text-center pt-24 pb-12 mx-auto">
                <HeroContent
                    badge={t("section-badge")}
                    title={t("title")}
                    description={t("description")}
                    primary={h("cta.primary")}
                    secondary={h("cta.secondary")}
                />
            </Container>

        </Section>
    );
}
