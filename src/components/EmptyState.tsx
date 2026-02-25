import { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

const EmptyState = ({ icon: Icon, title, description, actionLabel, onAction }: EmptyStateProps) => (
  <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
    <div className="h-14 w-14 rounded-2xl bg-muted/60 flex items-center justify-center mb-5">
      <Icon className="h-7 w-7 text-muted-foreground" />
    </div>
    <h3 className="text-base font-semibold text-card-foreground mb-1.5">{title}</h3>
    <p className="text-sm text-muted-foreground max-w-sm">{description}</p>
    {actionLabel && onAction && (
      <Button onClick={onAction} className="mt-5 gap-1.5">
        {actionLabel}
      </Button>
    )}
  </div>
);

export default EmptyState;
