"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import { data } from "../../../../../../public/data/data";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function HomeAbout({ hideReadMore = false }: { hideReadMore?: boolean }) {
  const tAbout = useTranslations("about");
  const { clinicImage } = data;
  const { members } = data.doctor;

  const features = [
    "Latest medical devices and technologies",
    "Accurate and comprehensive follow-up after treatment",
    "An elite group of distinguished doctors",
  ];

  return (
    <section className="relative w-full overflow-hidden bg-background py-20 lg:py-32">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 start-0 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px]" />
        <div className="absolute bottom-0 end-0 w-[400px] h-[400px] rounded-full bg-accent/5 blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 xl:px-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* LEFT: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex flex-col items-start"
          >
            <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary bg-primary/10 px-4 py-1.5 rounded-full mb-6">
              CMed Center
            </span>
            <h2 className="text-4xl lg:text-5xl font-black text-foreground mb-6 leading-tight">
              {tAbout("intro-title")}
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              {tAbout("intro-text")}
            </p>

            {/* Features List */}
            <ul className="flex flex-col gap-4 mb-10 w-full">
              {features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                  <span className="text-foreground font-medium">{feature}</span>
                </li>
              ))}
            </ul>

            {!hideReadMore && (
              <Link
                href="/about"
                className="group inline-flex items-center gap-3 px-8 py-4 text-base font-bold text-primary-foreground rounded-full bg-primary shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-1 transition-all duration-300"
              >
                {tAbout("page-title")}
                <ArrowRight className="w-5 h-5 rtl:rotate-180 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </Link>
            )}
          </motion.div>

          {/* RIGHT: Images & Visuals */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 40 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative lg:h-[600px] w-full"
          >
            {/* Main Image */}
            <div className="relative w-full h-[400px] lg:h-full rounded-[2rem] overflow-hidden border border-border/50 shadow-2xl">
              <Image
                src={clinicImage}
                alt="CMed Clinic"
                fill
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </div>

            {/* Floating Doctors Card */}
            <div className="absolute -bottom-8 lg:bottom-12 -start-4 lg:-start-12 bg-background/95 backdrop-blur-xl border border-border/50 p-6 rounded-2xl shadow-2xl z-20 max-w-[280px]">
            <a href="#team" className="flex items-center justify-between mb-4 group">
                <h4 className="font-bold text-foreground group-hover:text-primary transition-colors">
                  {tAbout("team-title")}
                </h4>
                <span className="text-sm text-primary group-hover:underline font-medium">
                  {tAbout("view-all")}
                </span>
              </a>
              <div className="flex -space-x-4 rtl:space-x-reverse mb-3">
                {members.slice(0, 4).map((member, i) => (
                  <div key={member.id} className="relative w-12 h-12 rounded-full border-2 border-background overflow-hidden z-10" style={{ zIndex: 10 - i }}>
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
                {members.length > 4 && (
                  <div className="relative w-12 h-12 rounded-full border-2 border-background bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground z-0">
                    +{members.length - 4}
                  </div>
                )}
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Elite experts across multiple specialties ready to provide the best care.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
