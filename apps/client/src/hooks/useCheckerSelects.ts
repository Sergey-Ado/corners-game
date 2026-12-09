import { GameConstants } from '@repo/shared/game';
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
      setValues(previousValues => {
        const nextValues = structuredClone(previousValues);

        nextValues[index] = isSelect;

        return nextValues;
      });
    };

    return { isSelect, setIsSelect };
  });
}
