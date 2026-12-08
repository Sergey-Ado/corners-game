import clsx from 'clsx';
import './BoardCell.css';
import { useSelector } from 'react-redux';
import { RootState } from '@/app/store/store';

interface props {
  row: number;
  col: number;
  onClick: (row: number, col: number) => void;
  isAlert: boolean;
  text: string;
}

export default function BoardCell({
  row,
  col,
  onClick,
  isAlert = false,
  text,
}: props) {
  const isOwnMove = useSelector(
    (state: RootState) => state.general.game.isOwnMove
  );

  const color = (row + col) % 2 === 0 ? 'light' : 'dark';
  const cellColorStyle =
    color === 'light'
      ? 'bg-chess-cell-light border border-black text-chess-cell-dark'
      : 'bg-chess-cell-dark border border-white text-chess-cell-light';
  const hoverClass = isOwnMove ? 'chess-square' : '';

  return (
    <div
      className={clsx(
        'relative flex justify-center items-center',
        cellColorStyle,
        hoverClass
      )}
      role="gridcell"
      aria-label={`${color} square, row ${row + 1}, column ${col + 1}`}
      onClick={() => onClick(row, col)}
      style={{ background: isAlert ? '#FF0000' : '' }}>
      {text}
    </div>
  );
}
