import React, { createContext, useState } from "react";

export const ToastContext = createContext();

function ToastProvider({ children }) {
  const [toastList, setToastList] = useState([]);
  return (
    <ToastContext
      value={{
        toastList,
        setToastList,
      }}
    >
      {children}
    </ToastContext>
  );
}

export default ToastProvider;
