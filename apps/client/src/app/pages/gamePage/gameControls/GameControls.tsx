import clsx from 'clsx';
import { useTranslation } from 'react-i18next';

export default function GameControls() {
  const { t } = useTranslation();

  const opponentsMove = t('game.panel.opponents-move');
  const reset = t('game.panel.reset');
  const move = t('game.panel.move');

  return (
    <div
      className={clsx(
        'visual-panel p-2',
        'flex items-center gap-2 flex-wrap justify-center'
      )}>
      <span className="grow text-center">{opponentsMove}: 1 / 40</span>
      <div className="flex gap-2">
        <button type="button" className="button px-2 py-1">
          {reset}
        </button>
        <button type="button" className="button px-2 py-1">
          {move}
        </button>
      </div>
    </div>
  );
}
