import clsx from 'clsx';
import './GamePage.css';
import BoardCell from './boardCell/BoardCell';

export default function GamePage() {
  const squares = Array.from({ length: 64 }, (_, index) => {
    const row = Math.floor(index / 8);
    const col = index % 8;

    return <BoardCell row={row} col={col} key={index} />;
  });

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
            'border-3 dark:border-white'
          )}
          role="grid"
          aria-label="Chess board">
          {squares}
        </div>
      </div>
    </main>
  );
}
