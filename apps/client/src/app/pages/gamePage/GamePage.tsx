import clsx from 'clsx';
// import { useRef } from 'react';
// import useCellAlerts from '@/hooks/useCellAlerts';
// import useCellTexts from '@/hooks/useCellTexts';
import GameControls from './gameControls/GameControls';
import GameBoard from './gameBoard/GameBoard';
import {
  GameState,
  //  SequenceMember
} from '@repo/shared/game';
import CheckerList from './gameBoard/checkerList/CheckerList';
// import useCheckerSelects from '@/hooks/useCheckerSelects';
import { useLoaderData } from 'react-router';
import {
  useDispatch,
  // useSelector
} from 'react-redux';
import {
  changeCurrentMove,
  changeIsOwnMove,
  changeOwnColor,
} from '@/app/store/generalSlice';
// import { RootState } from '@/app/store/store';
import { TypedSocket } from '@/types/general.types';
// import { toast } from 'sonner';
// import { useTranslation } from 'react-i18next';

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
  // const isOwnMove = useSelector(
  //   (state: RootState) => state.general.game.isOwnMove
  // );

  // const alerts = useCellAlerts();
  // const cellTexts = useCellTexts();
  // const sequenceRef = useRef<SequenceMember[]>([]);
  // const canClickRef = useRef(true);
  // const stepTypeRef = useRef<StepType>('unknown');
  // const checkerSelects = useCheckerSelects();

  // const { t } = useTranslation();
  // const errorMessage = t('game.error');

  // const onClickReset = () => {
  //   for (const [index, value] of sequenceRef.current.entries()) {
  //     const { row, col } = value;
  //     if (index === 0) {
  //       for (const checker of checkers) {
  //         checkerSelects[checker.id].setIsSelect(false);
  //       }
  //     } else {
  //       cellTexts[row][col].setText('');
  //     }
  //   }
  //   stepTypeRef.current = 'unknown';
  //   sequenceRef.current = [];
  // };

  // const onClickMove = () => {
  //   if (sequenceRef.current.length < 2) {
  //     toast.error(errorMessage);
  //   } else {
  //     socket.emit('game:sequence-to-server', { sequence: sequenceRef.current });
  //   }
  // };

  return (
    <main>
      <GameControls
        socket={socket}
        // onClickReset={onClickReset}
        // onClickMove={onClickMove}
      />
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
          <GameBoard socket={socket}>
            <CheckerList checkers={checkers} socket={socket} />
          </GameBoard>
        </div>
      </div>
    </main>
  );
}
