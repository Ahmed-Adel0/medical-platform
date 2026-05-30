"use client";

import { motion } from "framer-motion";
import { DoctorStats } from "../../../../../../../public/data/data.types";
import { BriefcaseMedical, Scissors, Building2 } from "lucide-react";

interface DoctorStatsGridProps {
  stats: DoctorStats;
  casesLabel: string;
  surgeriesLabel: string;
  branchesLabel: string;
}

export default function DoctorStatsGrid({
  stats,
  casesLabel,
  surgeriesLabel,
  branchesLabel,
}: DoctorStatsGridProps) {
  const items = [
    {
      value: stats.cases,
      label: casesLabel,
      icon: <BriefcaseMedical className="h-6 w-6" />,
      suffix: "+",
    },
    {
      value: stats.surgeries,
      label: surgeriesLabel,
      icon: <Scissors className="h-6 w-6" />,
      suffix: "+",
    },
    {
      value: stats.branches,
      label: branchesLabel,
      icon: <Building2 className="h-6 w-6" />,
      suffix: "",
    },
  ];

  return (
    <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1">
      {items.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="flex items-center gap-4 rounded-2xl border border-border/50 bg-card/50 p-4 transition-colors hover:bg-card hover:shadow-sm"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            {item.icon}
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">
              {item.value}
              {item.suffix}
            </p>
            <p className="text-sm text-muted-foreground">{item.label}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
