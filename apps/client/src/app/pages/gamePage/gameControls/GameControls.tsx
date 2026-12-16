import { RootState } from '@/app/store/store';
import { TypedSocket } from '@/types/general.types';
import clsx from 'clsx';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';

interface props {
  // onClickReset: () => void;
  // onClickMove: () => void;
  socket: TypedSocket;
}

export default function GameControls(
  // { onClickReset, onClickMove }: props
  { socket }: props
) {
  const isOwnMove = useSelector(
    (state: RootState) => state.general.game.isOwnMove
  );
  const currentMove = useSelector(
    (state: RootState) => state.general.game.currentMove
  );

  const { t } = useTranslation();

  const yourMove = t('game.panel.your-move');
  const opponentsMove = t('game.panel.opponents-move');
  const reset = t('game.panel.reset');
  const move = t('game.panel.move');

  const onClickReset = () => {
    socket.emit('game:ask-reset-sequence');
  };

  const onClickMove = () => {
    socket.emit('game:ask-move-sequence');
  };

  return (
    <div
      className={clsx(
        'visual-panel p-2',
        'flex items-center gap-2 flex-wrap justify-center'
      )}>
      <span className="grow text-center">
        {isOwnMove ? yourMove : opponentsMove}: {currentMove}
      </span>
      <div className="flex gap-2">
        <button
          type="button"
          className="button px-2 py-1"
          onClick={onClickReset}
          disabled={!isOwnMove}>
          {reset}
        </button>
        <button
          type="button"
          className="button px-2 py-1"
          disabled={!isOwnMove}
          onClick={onClickMove}>
          {move}
        </button>
      </div>
    </div>
  );
}
