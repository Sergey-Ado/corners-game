import { GameConstants } from '@/types/game.types';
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
        const temp = structuredClone(values);

        temp[row][col] = true;
        setValues(structuredClone(temp));

        const timeout = setTimeout(() => {
          temp[row][col] = false;
          setValues(structuredClone(temp));
          clearTimeout(timeout);
          fn();
        }, GameConstants.ALERT_DELAY);
      };

      return { isAlert, callAlert };
    })
  );
}
