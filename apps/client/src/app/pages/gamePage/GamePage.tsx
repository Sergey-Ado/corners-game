import clsx from 'clsx';
import { useState } from 'react';
import useCellAlerts from '@/hooks/useCellAlerts';
import useCellTexts from '@/hooks/useCellTexts';
import GameControls from './gameControls/GameControls';
import GameBoard from './gameBoard/GameBoard';
import { Checker } from '@repo/shared/game';
import CheckerList from './gameBoard/checkerList/CheckerList';

const initCheckers: Checker[] = Array.from({ length: 24 }, (_, index) => {
  const row = Math.floor(index / 4) + (index < 12 ? 0 : 2);
  const col = (index % 4) + (index < 12 ? 0 : 4);

  return {
    id: index,
    row,
    col,
    color: index < 12 ? 'black' : 'white',
  };
});

export default function GamePage() {
  const [checkers] = useState(initCheckers);
  const alerts = useCellAlerts();
  const [canClick, setCanClick] = useState(true);
  const cellTexts = useCellTexts();

  const onClickCell: (row: number, col: number) => void = (row, col) => {
    console.log(row, col);

    if (!canClick) return;
    setCanClick(false);

    cellTexts[row][col].setText(`${row} - ${col}`);
    alerts[row][col].callAlert(() => {
      setCanClick(true);
    });
  };

  const isAlerts = alerts.map(row => row.map(item => item.isAlert));
  const texts = cellTexts.map(row => row.map(item => item.text));

  return (
    <main>
      <GameControls />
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
            <CheckerList checkers={checkers} onClick={onClickCell} />
          </GameBoard>
        </div>
      </div>
    </main>
  );
}
