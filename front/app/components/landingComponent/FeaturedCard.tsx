import { ReactNode } from "react";

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

export default function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="bg-white shadow-sm border border-gray-100 rounded-2xl p-6 flex flex-col items-center text-center transition hover:shadow-md">
      <div className="text-[var(--color-mossgreen)] mb-4 text-3xl">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-[var(--color-darkgreen)] mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );
}