"use client";

import { createContext, useContext, useMemo, useState } from "react";

interface RickRollState {
  /** True once the rickroll page has taken over the viewport. */
  active: boolean;
  /** Called by the rickroll page on mount. */
  activate: () => void;
}

const RickRollContext = createContext<RickRollState>({
  active: false,
  activate: () => {},
});

interface RickRollProviderProps {
  children: React.ReactNode;
}

/**
 * Lets a page (currently only the rickroll 404) signal that it wants the
 * surrounding chrome — nav pill, scroll progress, back-to-top and footer —
 * gone. Lives above `VersionedLayoutUI` so it can render without them.
 */
export function RickRollProvider({ children }: RickRollProviderProps) {
  const [active, setActive] = useState(false);

  const value = useMemo<RickRollState>(
    () => ({ active, activate: () => setActive(true) }),
    [active],
  );

  return (
    <RickRollContext.Provider value={value}>
      {children}
    </RickRollContext.Provider>
  );
}

export const useRickRoll = () => useContext(RickRollContext);
