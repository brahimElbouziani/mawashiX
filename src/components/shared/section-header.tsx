import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  description?: string;
  /** Use on dark section backgrounds */
  inverted?: boolean;
  className?: string;
}

export function SectionHeader({ title, description, inverted, className }: SectionHeaderProps) {
  return (
    <div className={cn("mb-10 max-w-3xl lg:mb-12", className)}>
      <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">{title}</h2>
      {description && (
        <p
          className={cn(
            "mt-4 max-w-2xl text-base leading-relaxed sm:text-lg",
            inverted ? "text-white/80" : "text-muted-foreground"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
