import React, { useContext, useEffect } from "react";

import Toast from '../Toast';
import { ToastContext } from "../ToastProvider";
import styles from './ToastShelf.module.css';

function ToastShelf() {
  const { toastList, setToastList } = useContext(ToastContext);

  function dismissAll(event) {
    if (event.code === "Escape") {
      setToastList([]);
    }
  }

  function handleDismiss(id) {
    const nextToasts = toastList.filter((item) => {
      return item.id !== id;
    });

    setToastList(nextToasts);
  }

  useEffect((event) => {
    window.addEventListener("keydown", dismissAll);

    return () => {
      window.removeEventListener("keydown", dismissAll);
    };
  });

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
