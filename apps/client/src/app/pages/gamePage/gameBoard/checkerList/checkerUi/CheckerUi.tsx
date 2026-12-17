import { RootState } from '@/app/store/store';
import { TypedSocket } from '@/types/general.types';
import { Checker, ClickStatus, SequenceMember } from '@repo/shared/game';
import clsx from 'clsx';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

interface props extends Checker {
  socket: TypedSocket;
}

export default function CheckerUI({ row, col, color, socket }: props) {
  const isOwnMove = useSelector(
    (state: RootState) => state.general.game.isOwnMove
  );
  const [select, setSelect] = useState(false);

  const fillColor = color === 'white' ? '#FEE0B1' : '#3F3423';
  const strokeColor = color === 'white' ? '#3F3423' : '#FEE0B1';
  const selectStyle = select
    ? 'animate-checker-pulse shadow-[0_0_6px_6px_rgba(34,159,197,0.75)]'
    : isOwnMove
      ? 'hover:shadow-[0_0_6px_6px_rgba(34,159,197,0.75)] hover:scale-80'
      : '';

  useEffect(() => {
    const onSendClickStatus = ({
      clickStatus,
    }: {
      clickStatus: ClickStatus;
    }) => {
      if (clickStatus.row !== row || clickStatus.col !== col) return;

      if (clickStatus.status === 'select-checker') {
        setSelect(true);
      } else {
        setSelect(false);
      }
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

      setSelect(false);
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
        'flex justify-center items-center',
        'w-[12.5%] h-[12.5%] p-[1%] absolute',
        'duration-300',
        alert
      )}
      role="checker-ui"
      style={{ left: `${12.5 * col}%`, top: `${12.5 * row}%` }}
      onClick={() => onClick(row, col)}>
      <svg
        width="100%"
        height="100%"
        className={clsx('rounded-full duration-300', selectStyle)}
        role="checker-icon"
        viewBox="0 0 640 640"
        fill="none"
        xmlns="http://www.w3.org/2000/svg">
        <g clipPath="url(#clip0_2001_2)">
          <circle cx="320" cy="320" r="320" fill={fillColor} />
          <circle
            cx="320"
            cy="320"
            r="311"
            strokeWidth="18"
            stroke={strokeColor}
          />
          <path
            d="M217.367 47.6162C145.341 84.7885 85.9982 144.11 47.7959 216.889C77.3315 138.959 139.372 77.0189 217.367 47.6162Z"
            fill={strokeColor}
          />
          <circle
            cx="320"
            cy="320"
            r="245.5"
            strokeWidth="9"
            stroke={strokeColor}
          />
          <path
            d="M320.5 85C372.414 85 420.404 101.798 459.332 130.255C421.815 105.446 376.845 91 328.5 91C197.332 91 91 197.332 91 328.5C91 376.845 105.446 421.815 130.255 459.332C101.798 420.404 85 372.414 85 320.5C85 190.437 190.437 85 320.5 85Z"
            fill={strokeColor}
          />
          <circle
            cx="320.5"
            cy="320.5"
            r="183"
            strokeWidth="9"
            stroke={strokeColor}
          />
          <path
            d="M320 148C358.921 148 394.82 160.93 423.643 182.725C395.925 163.96 362.493 153 326.5 153C230.679 153 153 230.679 153 326.5C153 362.493 163.96 395.925 182.725 423.643C160.93 394.82 148 358.921 148 320C148 225.007 225.007 148 320 148Z"
            fill={strokeColor}
          />
          <circle
            cx="320.5"
            cy="320.5"
            r="109.5"
            strokeWidth="8"
            stroke={strokeColor}
          />
          <path
            d="M320 222C338.136 222 355.122 226.927 369.691 235.515C357.746 230.669 344.685 228 331 228C274.115 228 228 274.115 228 331C228 344.685 230.669 357.746 235.515 369.691C226.927 355.122 222 338.136 222 320C222 265.876 265.876 222 320 222Z"
            fill={strokeColor}
          />
          <circle
            cx="319.5"
            cy="319.5"
            r="45.5"
            strokeWidth="10"
            stroke={strokeColor}
          />
          <path
            d="M319.5 284C329.015 284 337.656 287.744 344.03 293.839C339.546 292.01 334.641 291 329.5 291C308.237 291 291 308.237 291 329.5C291 334.641 292.01 339.546 293.839 344.03C287.744 337.656 284 329.015 284 319.5C284 299.894 299.894 284 319.5 284Z"
            fill={strokeColor}
          />
        </g>
        <defs>
          <clipPath id="clip0_2001_2">
            <rect width="640" height="640" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}
