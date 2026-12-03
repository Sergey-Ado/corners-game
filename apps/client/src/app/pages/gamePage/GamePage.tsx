import clsx from 'clsx';
import './GamePage.css';
import BoardCell from './boardCell/BoardCell';
import Checker from './boardCell/checker/Checker';
import { useState } from 'react';

const startState: Array<{
  row: number;
  col: number;
  color: 'light' | 'dark';
  id: number;
}> = Array.from({ length: 24 }, (_, index) => {
  const row = Math.floor(index / 4) + (index < 12 ? 0 : 2);
  const col = (index % 4) + (index < 12 ? 0 : 4);

  return { id: index, row, col, color: index < 12 ? 'dark' : 'light' };
});

export default function GamePage() {
  const squares = Array.from({ length: 64 }, (_, index) => {
    const row = Math.floor(index / 8);
    const col = index % 8;

    return <BoardCell row={row} col={col} key={index} />;
  });

  const [checkers] = useState(startState);

  const array = checkers.map(checker => (
    <Checker
      row={checker.row}
      col={checker.col}
      color={checker.color}
      key={checker.id}
    />
  ));

  return (
    <main
      className={clsx(
        'flex grow shrink basis-0',
        'min-w-0 min-h-0 mt-1',
        'justify-center items-center'
      )}>
      <div
        className={clsx(
          'visual-panel p-2',
          'flex grow shrink basis-0',
          'min-w-0 min-h-0',
          'justify-center items-center'
        )}>
        <div
          className={clsx(
            'grid grid-rows-8 grid-cols-8',
            'aspect-square w-[min(100%,calc(100dvh-6.5rem))]',
            'border-3 dark:border-white',
            'relative'
          )}
          role="grid"
          aria-label="Chess board">
          {squares}

          <div className="w-full h-full absolute">{array}</div>
        </div>
      </div>
    </main>
  );
}
