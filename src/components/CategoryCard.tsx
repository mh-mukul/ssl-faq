
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CategoryCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  count: number;
  className?: string;
}

const CategoryCard = ({ title, description, icon, count, className }: CategoryCardProps) => {
  return (
    <div className={cn("category-card group", className)}>
      <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-full bg-ssl-blue/10 text-ssl-blue">
        {icon}
      </div>
      
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-ssl-gray mb-4 text-sm">{description}</p>
      
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium px-2 py-1 bg-ssl-blue/5 rounded-full">
          {count} articles
        </span>
        
        <button className="text-ssl-blue flex items-center text-sm font-medium group-hover:underline">
          View All
          <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
};

export default CategoryCard;
