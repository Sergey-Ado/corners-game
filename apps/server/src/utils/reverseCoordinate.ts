/* eslint-disable no-redeclare */
import { GameConstants, SequenceMember } from '@repo/shared/game';

function reverseCell<T extends SequenceMember>(value: T): T {
  const result = structuredClone(value);

  return Object.assign(result, {
    row: GameConstants.ROW_COUNT - 1 - result.row,
    col: GameConstants.COL_COUNT - 1 - result.col,
  });
}

export default function reverseCoordinates<T extends SequenceMember>(
  value: T
): T;
export default function reverseCoordinates<T extends SequenceMember>(
  value: T[]
): T[];
export default function reverseCoordinates(
  value: SequenceMember | SequenceMember[]
): SequenceMember | SequenceMember[] {
  return Array.isArray(value)
    ? value.map(item => reverseCell(item))
    : reverseCell(value);
}
