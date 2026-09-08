interface MetricCardProps {
  stat: {
    title: string;
    value: string | number;
    icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    iconColor: string;
    description?: string;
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
      className="flex items-center gap-4 rounded-md border border-neutral-200 bg-white p-3"
    >
      {/* Left Icon */}
      <div className="shrink-0">
        {/* <Icon className={`h-10 w-10 ${stat.iconColor}`} /> */}
        <img
          className="h-20 w-20"
          src={
            stat.title === "Total Pets"
              ? "/total_pets_kpi.png"
              : "/vaccine_kpi.png"
          }
          alt={stat.title}
        />
      </div>

      {/* Right Details Stack */}
      <div className="flex flex-col justify-center">
        <span className="text-sm font-medium text-neutral-400">
          {stat.title}
        </span>

        <span className="text-2xl font-bold tracking-tight text-neutral-800">
          {stat.value}
        </span>

        <span className="text-xs text-neutral-400">
          {stat.title === "Total Pets"
            ? "Pets registered"
            : "In the next 30 days"}
        </span>
      </div>
    </div>
  );
};
