import { createContext, useState } from 'react';

export const UIContext = createContext(null);

export function UIProvider({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <UIContext.Provider value={{ sidebarOpen, setSidebarOpen, toast, setToast, showToast }}>
      {children}
    </UIContext.Provider>
  );
}
