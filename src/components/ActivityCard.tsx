import { useTheme } from '../contexts/ThemeContext';

interface ActivityCardProps {
  icon: React.ReactNode;
  title: string;
  date?: string;
  description: string;
}

export default function ActivityCard({ icon, title, date, description }: ActivityCardProps) {
  const { theme } = useTheme();
  
  return (
    <div className="flex gap-3">
      <div className="flex-shrink-0 mt-1 text-[#60A5FA]">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="mb-1 md:flex md:items-baseline md:justify-between md:gap-6">
          <h3 className="text-lg font-bold">{title}</h3>
          {date && (
            <p className={`text-sm md:whitespace-nowrap ${
              theme === 'dark' ? 'text-[#9CA3AF]' : 'text-gray-500'
            }`}>{date}</p>
          )}
        </div>
        <p className={`max-w-2xl leading-relaxed ${
          theme === 'dark' ? 'text-[#E4E6EB]' : 'text-gray-700'
        }`}>{description}</p>
      </div>
    </div>
  );
}
