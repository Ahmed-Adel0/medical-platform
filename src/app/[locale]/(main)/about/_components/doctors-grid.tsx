

import { DoctorCard, DoctorCardProps } from '@/components/shared/cards/doctor-card';

export default function DoctorsGrid({
  doctors,
  readMoreLabel,
}: {
  doctors: DoctorCardProps[];
  readMoreLabel: string;
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
      {doctors.map((doc) => (
        <DoctorCard 
          key={doc.id}
          doctor={doc}
          readMoreLabel={readMoreLabel}
        />
      ))}
    </div>
  );
}
