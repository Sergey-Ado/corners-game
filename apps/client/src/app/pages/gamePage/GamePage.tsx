import clsx from 'clsx';
import { useRef, useState } from 'react';
import useCellAlerts from '@/hooks/useCellAlerts';
import useCellTexts from '@/hooks/useCellTexts';
import GameControls from './gameControls/GameControls';
import GameBoard from './gameBoard/GameBoard';
import { Checker } from '@repo/shared/game';
import CheckerList from './gameBoard/checkerList/CheckerList';
import { GameConstants, StepType } from '@/types/game.types';
import useCheckerSelects from '@/hooks/useCheckerSelects';
import CheckingClicksOnBoard from '@/utils/checkingClicksOnBoard';

const initCheckers: Checker[] = Array.from(
  { length: GameConstants.CHECKER_COUNT },
  (_, index) => {
    const row = Math.floor(index / 4) + (index < 12 ? 0 : 2);
    const col = (index % 4) + (index < 12 ? 0 : 4);

    return {
      id: index,
      row,
      col,
      color: index < 12 ? 'black' : 'white',
    };
  }
);
initCheckers[13].row = 4;
initCheckers[12].row = 4;
initCheckers[12].col = 3;

export default function GamePage() {
  const [checkers] = useState(initCheckers);
  const alerts = useCellAlerts();
  const cellTexts = useCellTexts();
  const chainRef = useRef<Array<{ row: number; col: number }>>([]);
  const canClickRef = useRef(true);
  const stepTypeRef = useRef<StepType>('unknown');
  const checkerSelects = useCheckerSelects();

  const onClickCell: (row: number, col: number) => void = (row, col) => {
    if (!canClickRef.current) return;

    const checker = checkers.find(item => item.row === row && item.col === col);

    const checkingClicks = new CheckingClicksOnBoard(
      row,
      col,
      'white',
      checker,
      chainRef.current,
      stepTypeRef.current
    );

    if (checker && checkingClicks.isFirstClickOnChecker()) {
      chainRef.current.push({ row, col });
      checkerSelects[checker.id].setIsSelect(true);
      return;
    }

    if (checker && checkingClicks.isSecondClickOnChecker()) {
      chainRef.current.pop();
      checkerSelects[checker.id].setIsSelect(false);
      return;
    }

    if (checkingClicks.isClickOnNearCell()) {
      stepTypeRef.current = 'shift';
      chainRef.current.push({ row, col });
      cellTexts[row][col].setText('1');
      return;
    }

    if (checkingClicks.isClickOnCellBehindChecker(checkers)) {
      stepTypeRef.current = 'jump';
      chainRef.current.push({ row, col });
      cellTexts[row][col].setText(String(chainRef.current.length - 1));
      return;
    }

    if (checkingClicks.isClickOnLastCell()) {
      chainRef.current.pop();
      cellTexts[row][col].setText('');
      if (chainRef.current.length === 1) stepTypeRef.current = 'unknown';
      return;
    }

    canClickRef.current = false;
    alerts[row][col].callAlert(() => (canClickRef.current = true));
  };

  const isAlerts = alerts.map(row => row.map(item => item.isAlert));
  const texts = cellTexts.map(row => row.map(item => item.text));
  const selects = checkerSelects.map(select => select.isSelect);

  const onClickReset = () => {
    for (const [index, value] of chainRef.current.entries()) {
      const { row, col } = value;
      if (index === 0) {
        const checker = checkers.find(
          item => item.row === row && item.col === col
        );

        if (checker) checkerSelects[checker.id].setIsSelect(false);
      } else {
        cellTexts[row][col].setText('');
      }
    }
    stepTypeRef.current = 'unknown';
    chainRef.current = [];
  };

  return (
    <main>
      <GameControls onClickReset={onClickReset} />
      <div
        className={clsx(
          'flex grow shrink basis-0',
          'min-w-0 min-h-0 mt-2',
          'justify-center items-center'
        )}>
        <div
          className={clsx(
            'visual-panel p-2',
            'flex grow shrink basis-0',
            'min-w-0 min-h-0',
            'justify-center items-center'
          )}>
          <GameBoard isAlerts={isAlerts} texts={texts} onClick={onClickCell}>
            <CheckerList
              checkers={checkers}
              onClick={onClickCell}
              selects={selects}
            />
          </GameBoard>
        </div>
      </div>
    </main>
  );
}
