import React, { createContext, useContext, useState, ReactNode } from "react";
import { Transfer, Action, initialTransfers, initialActions } from "@/data/mockData";

interface AppDataContextType {
  transfers: Transfer[];
  actions: Action[];
  approveTransfer: (id: string) => void;
  ignoreTransfer: (id: string) => void;
  completeAction: (id: string) => void;
  approvedSavings: number;
}

const AppDataContext = createContext<AppDataContextType | null>(null);

export const useAppData = () => {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error("useAppData must be inside AppDataProvider");
  return ctx;
};

export const AppDataProvider = ({ children }: { children: ReactNode }) => {
  const [transfers, setTransfers] = useState<Transfer[]>(initialTransfers);
  const [actions, setActions] = useState<Action[]>(initialActions);

  const approveTransfer = (id: string) =>
    setTransfers((prev) => prev.map((t) => (t.id === id ? { ...t, status: "approved" as const } : t)));

  const ignoreTransfer = (id: string) =>
    setTransfers((prev) => prev.map((t) => (t.id === id ? { ...t, status: "ignored" as const } : t)));

  const completeAction = (id: string) =>
    setActions((prev) => prev.map((a) => (a.id === id ? { ...a, status: "done" as const } : a)));

  const approvedSavings = transfers
    .filter((t) => t.status === "approved")
    .reduce((sum, t) => sum + t.estimatedSavings, 0);

  return (
    <AppDataContext.Provider value={{ transfers, actions, approveTransfer, ignoreTransfer, completeAction, approvedSavings }}>
      {children}
    </AppDataContext.Provider>
  );
};
