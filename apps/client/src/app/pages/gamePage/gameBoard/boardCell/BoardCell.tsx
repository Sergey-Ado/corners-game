import clsx from 'clsx';
import './BoardCell.css';
import { TypedSocket } from '@/types/general.types';
import { useEffect, useState } from 'react';
import { ClickStatus, GameConstants, SequenceMember } from '@repo/shared/game';
import { useSelector } from 'react-redux';
import { RootState } from '@/app/store/store';

interface props {
  row: number;
  col: number;
  socket: TypedSocket;
}

export default function BoardCell({ row, col, socket }: props) {
  const isOwnMove = useSelector(
    (state: RootState) => state.general.game.isOwnMove
  );
  const [isAlert, setIsAlert] = useState(false);
  const [text, setText] = useState('');

  const color = (row + col) % 2 === 0 ? 'light' : 'dark';
  const cellColorStyle =
    color === 'light'
      ? 'bg-chess-cell-light border border-black text-chess-cell-dark'
      : 'bg-chess-cell-dark border border-white text-chess-cell-light';
  const hoverClass = isOwnMove ? 'chess-square' : '';

  useEffect(() => {
    const onSendClickStatus = ({
      clickStatus,
    }: {
      clickStatus: ClickStatus;
    }) => {
      if (clickStatus.row !== row || clickStatus.col !== col) return;

      if (clickStatus.status === 'alert') {
        setIsAlert(true);
        const timeout = setTimeout(() => {
          setIsAlert(false);
          socket.emit('game:end-of-alert');
          clearTimeout(timeout);
        }, GameConstants.ALERT_DELAY);
      }

      setText(clickStatus.text);
    };

    const onSendResetSequence = ({
      sequence,
    }: {
      sequence: SequenceMember[];
    }) => {
      const member = sequence.find(
        item => item.row === row && item.col === col
      );

      if (!member) return;

      setText('');
    };

    socket.on('game:send-click-status', onSendClickStatus);
    socket.on('game:send-reset-sequence', onSendResetSequence);

    return () => {
      socket.off('game:send-click-status', onSendClickStatus);
      socket.off('game:send-reset-sequence', onSendResetSequence);
    };
  });

  const onClick = (row: number, col: number) => {
    socket.emit('game:click-cell', { row, col });
  };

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
