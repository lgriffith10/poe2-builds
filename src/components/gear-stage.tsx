"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

const StageContext = createContext<[number, (i: number) => void] | null>(null);

/** One gear stage (campaign, early maps, endgame…) for everything inside: the inventory picks it, the stats follow. */
export function GearStageProvider({ initial, children }: { initial: number; children: ReactNode }) {
  const state = useState(initial);
  return <StageContext.Provider value={state}>{children}</StageContext.Provider>;
}

export function useGearStage() {
  const state = useContext(StageContext);
  if (!state) throw new Error("useGearStage must be used inside <GearStageProvider>");
  return state;
}
