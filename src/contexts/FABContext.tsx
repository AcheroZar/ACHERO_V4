import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';

export interface FABAction {
  id: string;
  icon: LucideIcon;
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
}

interface FABContextType {
  actions: FABAction[];
  registerAction: (action: FABAction) => void;
  unregisterAction: (id: string) => void;
}

const FABContext = createContext<FABContextType | undefined>(undefined);

export function FABProvider({ children }: { children: ReactNode }) {
  const [actions, setActions] = useState<FABAction[]>([]);

  const registerAction = useCallback((action: FABAction) => {
    setActions((prev) => {
      // Avoid duplicates
      if (prev.find((a) => a.id === action.id)) return prev;
      return [...prev, action];
    });
  }, []);

  const unregisterAction = useCallback((id: string) => {
    setActions((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const contextValue = React.useMemo(() => ({ actions, registerAction, unregisterAction }), [actions, registerAction, unregisterAction]);

  return (
    <FABContext.Provider value={contextValue}>
      {children}
    </FABContext.Provider>
  );
}

export function useFAB(action: FABAction | null) {
  const context = useContext(FABContext);
  if (!context) {
    throw new Error('useFAB must be used within a FABProvider');
  }

  const { registerAction, unregisterAction } = context;

  React.useEffect(() => {
    if (action) {
      registerAction(action);
      return () => unregisterAction(action.id);
    }
  }, [action, registerAction, unregisterAction]);
}

export function useFABActions() {
  const context = useContext(FABContext);
  if (!context) {
    throw new Error('useFABActions must be used within a FABProvider');
  }
  return context.actions;
}
