import { GameConstants } from '@/types/game.types';
import { useState } from 'react';

const initValues = Array.from(
  { length: GameConstants.CHECKER_COUNT },
  () => false
);

export default function useCheckerSelects() {
  const [values, setValues] = useState(initValues);

  return Array.from({ length: GameConstants.CHECKER_COUNT }, (_, index) => {
    const isSelect = values[index];

    const setIsSelect = (isSelect: boolean) => {
      const temp = structuredClone(values);

      temp[index] = isSelect;
      setValues(structuredClone(temp));
    };

    return { isSelect, setIsSelect };
  });
}
