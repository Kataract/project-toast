import React, { useContext } from "react";

import Toast from '../Toast';
import { ToastContext } from "../ToastProvider";
import styles from './ToastShelf.module.css';

function ToastShelf() {
  const { toastList, setToastList } = useContext(ToastContext);

  function handleDismiss(id) {
    const nextToasts = toastList.filter((item) => {
      return item.id !== id;
    });

    setToastList(nextToasts);
  }
  return (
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
  );
}

export default ToastShelf;
