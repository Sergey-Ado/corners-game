import clsx from 'clsx';

interface props {
  row: number;
  col: number;
}

export default function BoardCell({ row, col }: props) {
  const color = (row + col) % 2 === 0 ? 'light' : 'dark';
  const cellColorStyle =
    color === 'light'
      ? 'bg-chess-cell-light border border-black'
      : 'bg-chess-cell-dark border border-white';

  return (
    <div
      className={clsx('relative', cellColorStyle)}
      role="gridcell"
      aria-label={`${color} square, row ${row + 1}, column ${col + 1}`}
    />
  );
}
