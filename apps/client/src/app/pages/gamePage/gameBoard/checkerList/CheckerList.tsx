import { Checker } from '@repo/shared/game';
import CheckerUI from './checkerUi/CheckerUi';

interface props {
  checkers: Checker[];
  onClick: (row: number, col: number) => void;
  selects: boolean[];
}

export default function CheckerList({ checkers, onClick, selects }: props) {
  const checkerUIs = checkers.map(checker => (
    <CheckerUI
      id={checker.id}
      row={checker.row}
      col={checker.col}
      color={checker.color}
      key={checker.id}
      onClick={onClick}
      select={selects[checker.id]}
    />
  ));

  return <>{checkerUIs}</>;
}
