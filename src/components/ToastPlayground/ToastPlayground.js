import React, { useContext, useState } from "react";

import Button from '../Button';
import { ToastContext } from "../ToastProvider";
import ToastShelf from "../ToastShelf";
import TypeSelector from "../TypeSelector";

import styles from './ToastPlayground.module.css';

const VARIANT_OPTIONS = ['notice', 'warning', 'success', 'error'];

function ToastPlayground() {
  const [selectedRadio, setSelectedRadio] = useState(null);
  const [message, setMessage] = useState("");
  const { toastList, setToastList } = useContext(ToastContext);

  return (

    <div className={styles.wrapper}>
      <header>
        <img alt="Cute toast mascot" src="/toast.png" />
        <h1>Toast Playground</h1>
      </header>

      <main>
      <ToastShelf />

      <form
        className={styles.controlsWrapper}
        onSubmit={(event) => {
          event.preventDefault();
          const nextToasts = [...toastList];
          nextToasts.push({
            message: message,
            type: selectedRadio,
            id: crypto.randomUUID(),
          });
          setToastList(nextToasts);
          setMessage("");
          // choosing to not unset radio cause that feels weird
        }}
      >
        <div className={styles.row}>
          <label
            htmlFor="message"
            className={styles.label}
            style={{ alignSelf: 'baseline' }}
          >
            Message
          </label>
          <div className={styles.inputWrapper}>
            <textarea
              id="message"
              className={styles.messageInput}
              onChange={(event) => setMessage(event.target.value)}
              value={message}
              />
            </div>
          </div>
          <TypeSelector
            options={VARIANT_OPTIONS}
            selectedRadio={selectedRadio}
            setSelectedRadio={setSelectedRadio}
          />

        <div className={styles.row}>
          <div className={styles.label} />
          <div
            className={`${styles.inputWrapper} ${styles.radioWrapper}`}
          >
            <Button>Pop Toast!</Button>
            </div>
        </div>
        </form>
      </main>
    </div>
  );
}

export default ToastPlayground;
