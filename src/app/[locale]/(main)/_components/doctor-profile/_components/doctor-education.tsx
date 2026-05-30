import { EducationItem } from "../../../../../../../public/data/data.types";
import { GraduationCap } from 'lucide-react';

interface DoctorEducationProps {
  education: EducationItem[];
  title: string;
}

export default function DoctorEducation({ education, title }: DoctorEducationProps) {
  return (
    <div className="space-y-4">
      <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-primary">
        <GraduationCap className="h-4 w-4" />
        {title}
      </h3>

      <ul className="space-y-3">
        {education.map((item, index) => (
          <li
            key={index}
            className="flex items-start gap-3 rounded-2xl border border-border/70 bg-muted/40 p-4 shadow-sm transition-colors hover:border-primary/20 hover:bg-muted/60"
          >
            <div className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-r from-primary to-primary/60" />
            <div>
              <p className="text-sm font-semibold text-foreground">{item.degree}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {item.institution} · {item.year}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
