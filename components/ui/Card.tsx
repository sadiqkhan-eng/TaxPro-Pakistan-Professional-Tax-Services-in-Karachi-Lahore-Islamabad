import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className = '', hover = false }: CardProps) {
  return (
    <div
      className={`bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-6 ${
        hover ? 'transition-all duration-200 hover:shadow-lg hover:border-emerald-200 dark:hover:border-emerald-800' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
