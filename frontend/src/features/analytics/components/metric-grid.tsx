import { MetricCard } from "./metric-card";

interface MetricGridProps {
  stats: {
    title: string;
    value: string | number;
  }[];
}

/**
 * A grid of metric cards.
 * @param param0 The props for the MetricGrid component.
 */
export const MetricGrid = ({ stats }: MetricGridProps) => {
  return (
    <section className="grid gap-4 sm:grid-cols-2">
      {stats.map((stat) => (
        <MetricCard key={stat.title} stat={stat} />
      ))}
    </section>
  );
};
