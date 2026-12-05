import { GameConstants } from '@/types/game.types';
import { useState } from 'react';

const initValues = Array.from({ length: GameConstants.ROW_COUNT }, () =>
  Array.from({ length: GameConstants.COL_COUNT }, () => '')
);

export default function useCellTexts() {
  const [values, setValues] = useState(initValues);

  return Array.from({ length: GameConstants.ROW_COUNT }, (_, row) =>
    Array.from({ length: GameConstants.COL_COUNT }, (__, col) => {
      const text = values[row][col];

      const setText = (value: string) => {
        const temporary = structuredClone(values);

        temporary[row][col] = value;
        setValues(structuredClone(temporary));
      };

      return { text, setText };
    })
  );
}
