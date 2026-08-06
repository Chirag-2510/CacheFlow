import {
  createContext,
  useContext,
  useState,
} from "react";

type AnimationContextType = {
  activeKey: string | null;
  setActiveKey: (key: string | null) => void;
};

const AnimationContext =
  createContext<AnimationContextType | null>(null);

export function AnimationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [activeKey, setActiveKey] =
    useState<string | null>(null);

  return (
    <AnimationContext.Provider
      value={{
        activeKey,
        setActiveKey,
      }}
    >
      {children}
    </AnimationContext.Provider>
  );
}

export function useAnimation() {
  const context = useContext(AnimationContext);

  if (!context) {
    throw new Error(
      "useAnimation must be used inside AnimationProvider"
    );
  }

  return context;
}
