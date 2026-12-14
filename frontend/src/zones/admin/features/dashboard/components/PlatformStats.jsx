
import {
  Users,
  BookOpen,
  Activity,
  BrainCircuit,
} from "lucide-react";
import StatsTile from "../../../components/StatsTile";

const iconMap = {
  users: Users,
  book: BookOpen,
  activity: Activity,
  brain: BrainCircuit,
};

export default function PlatformStats({ stats = [] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => (
        <StatsTile
          key={item.id}
          title={item.title}
          value={item.value}
          change={item.change}
          trend={item.trend}
          changeLabel={item.description}
          icon={iconMap[item.icon]}
        />
      ))}
    </div>
  );
}
