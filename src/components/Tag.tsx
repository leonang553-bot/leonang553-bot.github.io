import { useTheme } from '../contexts/ThemeContext';

interface TagProps {
  emoji?: string;
  label: string;
}

export default function Tag({ emoji, label }: TagProps) {
  const { theme } = useTheme();
  
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full ${
      theme === 'dark'
        ? 'bg-[#252A34] border border-[#3A3F4B] text-[#E4E6EB]'
        : 'bg-gray-100 border border-gray-300 text-gray-900'
    }`}>
      {emoji && <span>{emoji}</span>}
      <span>{label}</span>
    </span>
  );
}