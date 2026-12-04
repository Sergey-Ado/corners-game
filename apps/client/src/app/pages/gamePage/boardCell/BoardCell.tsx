import clsx from 'clsx';
import '../GamePage.css';

interface props {
  row: number;
  col: number;
  onClick: (row: number, col: number) => void;
  isAlert: boolean;
}

export default function BoardCell({
  row,
  col,
  onClick,
  isAlert = false,
}: props) {
  const color = (row + col) % 2 === 0 ? 'light' : 'dark';
  const cellColorStyle =
    color === 'light'
      ? 'bg-chess-cell-light border border-black'
      : 'bg-chess-cell-dark border border-white';

  return (
    <div
      className={clsx('relative', cellColorStyle, 'chess-square')}
      role="gridcell"
      aria-label={`${color} square, row ${row + 1}, column ${col + 1}`}
      onClick={() => onClick(row, col)}
      style={{ background: isAlert ? '#FF0000' : '' }}
    />
  );
}
