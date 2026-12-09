import clsx from 'clsx';
import { useRef } from 'react';
import useCellAlerts from '@/hooks/useCellAlerts';
import useCellTexts from '@/hooks/useCellTexts';
import GameControls from './gameControls/GameControls';
import GameBoard from './gameBoard/GameBoard';
import { GameState, SequenceMember } from '@repo/shared/game';
import CheckerList from './gameBoard/checkerList/CheckerList';
import { StepType } from '@/types/game.types';
import useCheckerSelects from '@/hooks/useCheckerSelects';
import CheckingClicksOnBoard from '@/utils/checkingClicksOnBoard';
import { useLoaderData } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import {
  changeCurrentMove,
  changeIsOwnMove,
  changeOwnColor,
} from '@/app/store/generalSlice';
import { RootState } from '@/app/store/store';
import { TypedSocket } from '@/types/general.types';
import { toast } from 'sonner';
import { useTranslation } from 'react-i18next';

export default function GamePage() {
  const { gameState, socket } = useLoaderData<{
    gameState: GameState;
    socket: TypedSocket;
  }>();
  const { checkers, currentPlayer, playerColor, currentMove } = gameState;

  const dispatch = useDispatch();
  dispatch(changeIsOwnMove(currentPlayer.id));
  dispatch(changeOwnColor(playerColor));
  dispatch(changeCurrentMove(currentMove));
  const isOwnMove = useSelector(
    (state: RootState) => state.general.game.isOwnMove
  );

  const alerts = useCellAlerts();
  const cellTexts = useCellTexts();
  const sequenceRef = useRef<SequenceMember[]>([]);
  const canClickRef = useRef(true);
  const stepTypeRef = useRef<StepType>('unknown');
  const checkerSelects = useCheckerSelects();

  const { t } = useTranslation();
  const errorMessage = t('game.error');

  const onClickCell: (row: number, col: number) => void = (row, col) => {
    if (!isOwnMove || !canClickRef.current) return;

    const checker = checkers.find(item => item.row === row && item.col === col);

    const checkingClicks = new CheckingClicksOnBoard(
      row,
      col,
      'white',
      checker,
      sequenceRef.current,
      stepTypeRef.current
    );

    if (checker && checkingClicks.isFirstClickOnChecker()) {
      sequenceRef.current.push({ row, col });
      checkerSelects[checker.id].setIsSelect(true);
      return;
    }

    if (checker && checkingClicks.isSecondClickOnChecker()) {
      sequenceRef.current.pop();
      checkerSelects[checker.id].setIsSelect(false);
      return;
    }

    if (checkingClicks.isClickOnNearCell()) {
      stepTypeRef.current = 'shift';
      sequenceRef.current.push({ row, col });
      cellTexts[row][col].setText('1');
      return;
    }

    if (checkingClicks.isClickOnCellBehindChecker(checkers)) {
      stepTypeRef.current = 'jump';
      sequenceRef.current.push({ row, col });
      cellTexts[row][col].setText(String(sequenceRef.current.length - 1));
      return;
    }

    if (checkingClicks.isClickOnLastCell()) {
      sequenceRef.current.pop();
      cellTexts[row][col].setText('');
      if (sequenceRef.current.length === 1) stepTypeRef.current = 'unknown';
      return;
    }

    canClickRef.current = false;
    alerts[row][col].callAlert(() => (canClickRef.current = true));
  };

  const isAlerts = alerts.map(row => row.map(item => item.isAlert));
  const texts = cellTexts.map(row => row.map(item => item.text));
  const selects = checkerSelects.map(select => select.isSelect);

  const onClickReset = () => {
    for (const [index, value] of sequenceRef.current.entries()) {
      const { row, col } = value;
      if (index === 0) {
        for (const checker of checkers) {
          checkerSelects[checker.id].setIsSelect(false);
        }
      } else {
        cellTexts[row][col].setText('');
      }
    }
    stepTypeRef.current = 'unknown';
    sequenceRef.current = [];
  };

  const onClickMove = () => {
    if (sequenceRef.current.length < 2) {
      toast.error(errorMessage);
    } else {
      socket.emit('game:sequence-to-server', { sequence: sequenceRef.current });
    }
  };

  return (
    <main>
      <GameControls onClickReset={onClickReset} onClickMove={onClickMove} />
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
