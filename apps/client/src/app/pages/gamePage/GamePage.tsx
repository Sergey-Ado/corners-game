import clsx from 'clsx';
import GameControls from './gameControls/GameControls';
import GameBoard from './gameBoard/GameBoard';
import { GameState } from '@repo/shared/game';
import CheckerList from './gameBoard/checkerList/CheckerList';
import { useLoaderData } from 'react-router';
import { useDispatch } from 'react-redux';
import {
  changeCurrentMove,
  changeIsOwnMove,
  changeOwnColor,
} from '@/app/store/generalSlice';
import { TypedSocket } from '@/types/general.types';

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

  return (
    <main>
      <GameControls socket={socket} />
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
