interface PageTitleProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
}

export default function PageTitle({
  title,
  subtitle,
  icon,
  action,
}: PageTitleProps) {
  return (
    <div className="flex items-start justify-between mb-4">
      <div className="flex items-center gap-3">
        {icon && (
          <div className="w-10 h-10 rounded bg-gov-teal/10 flex items-center justify-center text-gov-teal">
            {icon}
          </div>
        )}
        <div>
          <h1 className="text-lg font-bold text-gov-navy">{title}</h1>
          {subtitle && (
            <p className="text-xs text-gov-muted mt-0.5">{subtitle}</p>
          )}
        </div>
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
