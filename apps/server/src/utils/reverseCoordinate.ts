import { Checker, GameConstants } from '@repo/shared/game';

export default function reverseCoordinate(checkers: Checker[]): Checker[] {
  return checkers.map(checker => ({
    id: checker.id,
    row: GameConstants.ROW_COUNT - checker.row - 1,
    col: GameConstants.COL_COUNT - checker.col - 1,
    color: checker.color,
  }));
}
