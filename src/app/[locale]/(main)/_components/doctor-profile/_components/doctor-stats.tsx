import { DoctorStats } from "../../../../../../../public/data/data.types";

interface StatItemProps {
  value: number;
  label: string;
}

function StatItem({ value, label }: StatItemProps) {
  const formatted = value >= 1000 ? `${(value / 1000).toFixed(1)}K+` : `${value}+`;
  return (
    <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
      <span className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-secondary">
        {formatted}
      </span>
      <span className="mt-1 text-xs sm:text-sm text-white/60 text-center font-medium uppercase tracking-wide">
        {label}
      </span>
    </div>
  );
}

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
  return (
    <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full">
      <StatItem value={stats.cases}     label={casesLabel} />
      <StatItem value={stats.surgeries} label={surgeriesLabel} />
      <StatItem value={stats.branches}  label={branchesLabel} />
    </div>
  );
}
