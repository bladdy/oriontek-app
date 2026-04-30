import { createContext, useContext, useState } from "react";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const showLoading = () => setLoading(true);
  const hideLoading = () => setLoading(false);

  const showError = (msg) => setError(msg);
  const clearError = () => setError(null);

  return (
    <AppContext.Provider
      value={{
        loading,
        error,
        showLoading,
        hideLoading,
        showError,
        clearError
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);