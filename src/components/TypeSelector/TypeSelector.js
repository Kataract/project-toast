import React from "react";

import styles from "../ToastPlayground/ToastPlayground.module.css";

function TypeSelector({ options, selectedRadio, setSelectedRadio }) {
  return (
    <fieldset className={styles.row}>
      <legend className={styles.label}>Variant</legend>
      <div
        className={`${styles.inputWrapper} ${styles.radioWrapper} ${styles.fieldsetWrapper}`}
      >
        {options.map((item) => {
          return (
            <label htmlFor={`type-${item}`} key={item}>
              <input
                id={`type-${item}`}
                type="radio"
                name="type"
                value={item}
                checked={selectedRadio === item}
                onChange={(event) => setSelectedRadio(event.target.value)}
              />
              {item}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export default TypeSelector;
