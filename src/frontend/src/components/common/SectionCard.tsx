interface SectionCardProps {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  headerAction?: React.ReactNode;
}

export default function SectionCard({
  title,
  subtitle,
  children,
  className = "",
  headerAction,
}: SectionCardProps) {
  return (
    <div
      className={`bg-white border border-gov-border shadow-xs rounded-sm ${className}`}
    >
      {title && (
        <div className="flex items-center justify-between px-4 py-3 border-b border-gov-border bg-gray-50">
          <div>
            <h3 className="text-sm font-semibold text-gov-navy">{title}</h3>
            {subtitle && (
              <p className="text-xs text-gov-muted mt-0.5">{subtitle}</p>
            )}
          </div>
          {headerAction && <div>{headerAction}</div>}
        </div>
      )}
      <div className="p-4">{children}</div>
    </div>
  );
}
