import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface OnboardingState {
  hasSeenOnboarding: boolean;
  completedSteps: {
    viewedDashboard: boolean;
    reviewedRisk: boolean;
    approvedFirstAction: boolean;
  };
  showOnboarding: boolean;
  highlightFirstAction: boolean;
}

interface OnboardingContextType extends OnboardingState {
  dismissOnboarding: () => void;
  markStep: (step: keyof OnboardingState["completedSteps"]) => void;
  isNewUser: boolean;
  progressPercent: number;
}

const OnboardingContext = createContext<OnboardingContextType | null>(null);

export const useOnboarding = () => {
  const ctx = useContext(OnboardingContext);
  if (!ctx) throw new Error("useOnboarding must be inside OnboardingProvider");
  return ctx;
};

const STORAGE_KEY = "freshflow_onboarding";

export const OnboardingProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<OnboardingState>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
    return {
      hasSeenOnboarding: false,
      completedSteps: { viewedDashboard: false, reviewedRisk: false, approvedFirstAction: false },
      showOnboarding: true,
      highlightFirstAction: true,
    };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const dismissOnboarding = () => {
    setState((s) => ({ ...s, showOnboarding: false, hasSeenOnboarding: true }));
  };

  const markStep = (step: keyof OnboardingState["completedSteps"]) => {
    setState((s) => {
      const updated = { ...s, completedSteps: { ...s.completedSteps, [step]: true } };
      if (step === "approvedFirstAction") {
        updated.highlightFirstAction = false;
      }
      return updated;
    });
  };

  const steps = state.completedSteps;
  const completedCount = [steps.viewedDashboard, steps.reviewedRisk, steps.approvedFirstAction].filter(Boolean).length;
  const progressPercent = Math.round((completedCount / 3) * 100);
  const isNewUser = !steps.approvedFirstAction;

  return (
    <OnboardingContext.Provider
      value={{ ...state, dismissOnboarding, markStep, isNewUser, progressPercent }}
    >
      {children}
    </OnboardingContext.Provider>
  );
};
