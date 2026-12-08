import React, { useCallback, useContext, useEffect } from "react";

import Toast from '../Toast';
import { ToastContext } from "../ToastProvider";
import styles from './ToastShelf.module.css';

function ToastShelf() {
  const { toastList, setToastList, useEscapeKey } = useContext(ToastContext);

  const handleEscape = useCallback(() => {
    setToastList([]);
  }, [setToastList]);

  useEscapeKey(handleEscape);

  function handleDismiss(id) {
    const nextToasts = toastList.filter((item) => {
      return item.id !== id;
    });

    setToastList(nextToasts);
  }

  return (
    <div role="region" aria-live="polite" aria-label="Notification">
      <ol className={styles.wrapper}>
        {toastList.map((item) => {
          return (
            <li key={item.id} className={styles.toastWrapper}>
              <Toast
                variant={item.type}
                id={item.id}
                handleDismiss={handleDismiss}
              >
                {item.message}
              </Toast>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default ToastShelf;
