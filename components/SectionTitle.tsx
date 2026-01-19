import { ChevronRight } from 'lucide-react';

interface SectionTitleProps {
  title: React.ReactNode;
}

export default function SectionTitle({ title }: SectionTitleProps) {
  return (
    <div className="flex items-center justify-between mb-6 pb-2 border-b border-primary/20">
      <h2 className="text-xl font-bold text-gray-800 my-6">
        <span className="relative inline-block">
          {title}
          <span className="absolute left-0 -bottom-3 h-[2px] w-full bg-primary" />
        </span>
      </h2>

      <a
        href="#"
        className="flex items-center text-sm font-medium text-gray-800 hover:text-primary transition-colors"
      >
        View All
        <ChevronRight size={16} />
      </a>
    </div>
  );
}

