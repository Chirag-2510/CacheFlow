import {
  createContext,
  useContext,
  useState,
} from "react";

import type { CacheEvent } from "../types/events";

type UIEventContextType = {
  event: CacheEvent | null;
  emit: (event: CacheEvent) => void;
};

const UIEventContext =
  createContext<UIEventContextType | null>(null);

export function UIEventProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [event, setEvent] =
    useState<CacheEvent | null>(null);

  function emit(event: CacheEvent) {
    setEvent(event);
  }

  return (
    <UIEventContext.Provider
      value={{
        event,
        emit,
      }}
    >
      {children}
    </UIEventContext.Provider>
  );
}

export function useUIEvent() {
  const context = useContext(UIEventContext);

  if (!context) {
    throw new Error(
      "useUIEvent must be used inside UIEventProvider"
    );
  }

  return context;
}