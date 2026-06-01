import { Award, Clock3 } from 'lucide-react';

interface DoctorBioProps {
  name: string;
  specialty: string;
  bio: string;
  licenseNumber: string;
  yearsOfExperience: number;
 
  licenseLabel: string;
  experienceLabel: string;
}

export default function DoctorBio({
  name,
  specialty,
  bio,
  licenseNumber,
  yearsOfExperience,
  licenseLabel,
  experienceLabel,
}: DoctorBioProps) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {name}
        </h2>
        <p className="mt-3 text-base font-semibold text-primary sm:text-lg">
          {specialty}
        </p>
      </div>

      {bio ? (
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {bio}
        </p>
      ) : null}

      <div className="flex flex-wrap gap-3 pt-1">
        <div className="flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-4 py-2 text-sm text-foreground shadow-sm">
          <Award className="h-4 w-4 shrink-0 text-primary" />
          <span>
            {licenseLabel}: <strong className="font-semibold">{licenseNumber}</strong>
          </span>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-4 py-2 text-sm text-foreground shadow-sm">
          <Clock3 className="h-4 w-4 shrink-0 text-primary" />
          <span>
            {yearsOfExperience}+ {experienceLabel}
          </span>
        </div>
      </div>
    </div>
  );
}
