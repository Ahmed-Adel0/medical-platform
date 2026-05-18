import { EducationItem } from "../../../../../../../public/data/data.types";

interface DoctorEducationProps {
  education: EducationItem[];
  title: string;
}

export default function DoctorEducation({ education, title }: DoctorEducationProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold uppercase tracking-widest text-secondary">
        {title}
      </h3>
      <ul className="space-y-3">
        {education.map((item, index) => (
          <li
            key={index}
            className="flex gap-3 items-start p-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm"
          >
            {/* Timeline dot */}
            <div className="mt-1 flex-shrink-0 w-2 h-2 rounded-full bg-gradient-to-br from-primary to-secondary" />
            <div>
              {/* degree comes from i18n via parent */}
              <p className="text-sm font-semibold text-white">{item.degree}</p>
              {/* institution + year are static (English) */}
              <p className="text-xs text-white/60 mt-0.5">
                {item.institution} · {item.year}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
