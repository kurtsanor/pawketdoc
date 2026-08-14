interface MetricCardProps {
  stat: {
    title: string;
    value: string | number;
    icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    iconColor: string;
    trend?: string;
    trendColor?: string;
  };
}

/**
 * Component representing a single metric card.
 * @param param0 The props for the MetricCard component, including the metric details.
 * @returns The rendered MetricCard component.
 */
export const MetricCard = ({ stat }: MetricCardProps) => {
  const Icon = stat.icon;
  return (
    <div
      key={stat.title}
      className="flex items-center gap-4 rounded-md border border-neutral-200 bg-white p-5"
    >
      {/* Left Icon */}
      <div className="shrink-0">
        <Icon className={`h-10 w-10 ${stat.iconColor}`} />
      </div>

      {/* Right Details Stack */}
      <div className="flex flex-col justify-center">
        <span className="text-sm font-medium text-neutral-400">
          {stat.title}
        </span>
        <span className="text-2xl font-bold tracking-tight text-neutral-800">
          {stat.value}
        </span>
        {stat.trend && (
          <span className={`text-xs font-semibold ${stat.trendColor}`}>
            {stat.trend}
          </span>
        )}
      </div>
    </div>
  );
};
