import { Checker } from '@repo/shared/game';
import CheckerUI from './checkerUi/CheckerUi';
import { TypedSocket } from '@/types/general.types';

interface props {
  checkers: Checker[];
  socket: TypedSocket;
}

export default function CheckerList({ checkers, socket }: props) {
  const checkerUIs = checkers.map(checker => (
    <CheckerUI
      id={checker.id}
      row={checker.row}
      col={checker.col}
      color={checker.color}
      key={checker.id}
      socket={socket}
    />
  ));

  return <>{checkerUIs}</>;
}
