import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: number;
  description: string;
  icon: LucideIcon;
  color: string;
}

const StatCard = ({ title, value, description, icon: Icon, color }: StatCardProps) => (
  <article className="stat-card">
    <div className={`stat-icon ${color}`}><Icon size={21} /></div>
    <div className="stat-content">
      <p>{title}</p>
      <h2>{value.toLocaleString()}</h2>
      <span>{description}</span>
    </div>
  </article>
);

export default StatCard;
