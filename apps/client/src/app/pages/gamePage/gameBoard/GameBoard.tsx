import { GameConstants } from '@/types/game.types';
import BoardCell from './boardCell/BoardCell';
import clsx from 'clsx';
import { JSX } from 'react';

interface props {
  isAlerts: boolean[][];
  texts: string[][];
  onClick: (row: number, col: number) => void;
  children: JSX.Element | JSX.Element[];
}

export default function GameBoard({
  isAlerts,
  texts,
  onClick,
  children,
}: props) {
  const boardCells = Array.from(
    { length: GameConstants.ROW_COUNT * GameConstants.COL_COUNT },
    (_, index) => {
      const row = Math.floor(index / GameConstants.ROW_COUNT);
      const col = index % GameConstants.COL_COUNT;

      return (
        <BoardCell
          row={row}
          col={col}
          key={index}
          isAlert={isAlerts[row][col]}
          text={texts[row][col]}
          onClick={onClick}
        />
      );
    }
  );

  return (
    <div
      className={clsx(
        'grid grid-rows-8 grid-cols-8',
        'aspect-square w-[min(100%,calc(100dvh-10rem))]',
        'border-3 dark:border-white',
        'relative'
      )}
      role="grid"
      aria-label="Chess board">
      {boardCells}
      {children}
    </div>
  );
}
