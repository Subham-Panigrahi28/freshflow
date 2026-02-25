import { useOnboarding } from "@/contexts/OnboardingContext";
import { Check, Circle } from "lucide-react";

const progressSteps = [
  { key: "viewedDashboard" as const, label: "View Dashboard" },
  { key: "reviewedRisk" as const, label: "Review Risk" },
  { key: "approvedFirstAction" as const, label: "Approve First Action" },
];

const OnboardingProgress = () => {
  const { completedSteps, isNewUser, progressPercent } = useOnboarding();

  if (!isNewUser) return null;

  return (
    <div className="stat-card !p-5 border-primary/20 bg-primary/[0.03]">
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">Getting Started</p>
        <span className="text-xs font-bold text-primary">{progressPercent}%</span>
      </div>
      <div className="h-1.5 bg-muted rounded-full overflow-hidden mb-4">
        <div
          className="h-full bg-primary rounded-full transition-all duration-700 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
      <div className="space-y-2.5">
        {progressSteps.map((s) => {
          const done = completedSteps[s.key];
          return (
            <div key={s.key} className="flex items-center gap-2.5">
              {done ? (
                <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center">
                  <Check className="h-3 w-3 text-primary" />
                </div>
              ) : (
                <Circle className="h-5 w-5 text-muted-foreground/40" />
              )}
              <span className={`text-sm ${done ? "text-primary font-medium line-through opacity-60" : "text-card-foreground"}`}>
                {s.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OnboardingProgress;
