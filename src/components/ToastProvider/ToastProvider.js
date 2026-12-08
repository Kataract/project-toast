import React, { createContext, useState } from "react";

import useEscapeKey from "../../hooks/useEscapeKey";

export const ToastContext = createContext();

function ToastProvider({ children }) {
  const [toastList, setToastList] = useState([]);
  return (
    <ToastContext
      value={{
        toastList,
        setToastList,
        useEscapeKey
      }}
    >
      {children}
    </ToastContext>
  );
}

export default ToastProvider;
