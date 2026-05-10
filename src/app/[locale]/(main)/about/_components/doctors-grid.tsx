import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';

interface DoctorCardProps {
  id: string;
  name: string;
  specialty: string;
  image: string;
}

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
        <div key={doc.id} className="bg-[#0e1a4a]/50 backdrop-blur-sm border border-white/10 rounded-2xl p-6 lg:p-8 flex flex-col items-center text-center hover:border-blue-500/50 transition-all duration-300 group">
          <div className="relative w-32 h-32 lg:w-40 lg:h-40 rounded-full overflow-hidden mb-6 border-4 border-blue-500/20 group-hover:border-blue-500/50 transition-colors duration-300">
            <Image src={doc.image} alt={doc.name} fill className="object-cover" />
          </div>
          <h3 className="text-xl lg:text-2xl font-bold text-white mb-2">{doc.name}</h3>
          <p className="text-[#71eaff] text-sm lg:text-base font-medium mb-8">{doc.specialty}</p>
          
          <Button 
            asChild 
            variant="outline" 
            className="mt-auto w-full rounded-xl border-blue-500/30 bg-transparent hover:bg-blue-600/20 text-white hover:text-white transition-all h-12"
          >
            <Link href={`/doctors/${doc.id}`}>{readMoreLabel}</Link>
          </Button>
        </div>
      ))}
    </div>
  );
}
