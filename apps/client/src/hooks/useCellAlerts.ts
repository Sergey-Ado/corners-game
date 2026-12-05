import { useState } from 'react';

const initValues = Array.from({ length: 8 }, () =>
  Array.from({ length: 8 }, () => false)
);

export default function useCellAlerts() {
  const [values, setValues] = useState(initValues);

  return Array.from({ length: 8 }, (_, row) =>
    Array.from({ length: 8 }, (__, col) => {
      const isAlert = values[row][col];
      const callAlert = (fn: () => void) => {
        const temporary = structuredClone(values);

        temporary[row][col] = true;
        setValues(structuredClone(temporary));

        const timeout = setTimeout(() => {
          temporary[row][col] = false;
          setValues(structuredClone(temporary));
          clearTimeout(timeout);
          fn();
        }, 300);
      };

      return { isAlert, callAlert };
    })
  );
}
