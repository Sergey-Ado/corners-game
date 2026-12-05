import { Checker } from '@repo/shared/game';
import CheckerUI from './checkerUi/CheckerUi';

interface props {
  checkers: Checker[];
  onClick: (row: number, col: number) => void;
}

export default function CheckerList({ checkers, onClick }: props) {
  const checkerUIs = checkers.map(checker => (
    <CheckerUI
      id={checker.id}
      row={checker.row}
      col={checker.col}
      color={checker.color}
      key={checker.id}
      onClick={onClick}
    />
  ));

  return <>{checkerUIs}</>;
}
