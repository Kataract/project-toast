import React from "react";

function TypeSelector({ options, selectedRadio, setSelectedRadio }) {
  return (
    <>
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
    </>
  );
}

export default TypeSelector;
