import { useState } from "react";
import { useOnboarding } from "@/contexts/OnboardingContext";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, ArrowLeftRight, Zap, X, ChevronRight } from "lucide-react";

const steps = [
  {
    icon: LayoutDashboard,
    title: "Your Dashboard",
    description: "See today's risks at a glance — which stores need attention and how much value is at stake.",
  },
  {
    icon: ArrowLeftRight,
    title: "Smart Transfers",
    description: "FreshFlow recommends stock transfers between stores to prevent expiry before it happens.",
  },
  {
    icon: Zap,
    title: "Take Action",
    description: "Approve transfers and actions with one click — and see exactly how much loss you've avoided.",
  },
];

const OnboardingOverlay = () => {
  const { showOnboarding, hasSeenOnboarding, dismissOnboarding } = useOnboarding();
  const [step, setStep] = useState(0);

  if (!showOnboarding || hasSeenOnboarding) return null;

  const current = steps[step];
  const isLast = step === steps.length - 1;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 backdrop-blur-sm animate-fade-in">
      <div className="bg-card rounded-2xl shadow-2xl border w-full max-w-md mx-4 overflow-hidden animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-5 pb-0">
          <div className="flex gap-1.5">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === step ? "w-8 bg-primary" : i < step ? "w-4 bg-primary/40" : "w-4 bg-muted"
                }`}
              />
            ))}
          </div>
          <button
            onClick={dismissOnboarding}
            className="text-muted-foreground hover:text-foreground transition-colors p-1 -mr-1"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content */}
        <div className="px-8 pt-8 pb-6 text-center">
          <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
            <current.icon className="h-7 w-7 text-primary" />
          </div>
          <h2 className="text-xl font-bold text-card-foreground mb-2">{current.title}</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">{current.description}</p>
        </div>

        {/* Actions */}
        <div className="px-8 pb-6 flex gap-3">
          <Button
            variant="ghost"
            onClick={dismissOnboarding}
            className="flex-1 text-muted-foreground"
          >
            Skip
          </Button>
          <Button
            onClick={() => {
              if (isLast) dismissOnboarding();
              else setStep(step + 1);
            }}
            className="flex-1 gap-1.5"
          >
            {isLast ? "Get Started" : "Next"}
            {!isLast && <ChevronRight className="h-4 w-4" />}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OnboardingOverlay;
