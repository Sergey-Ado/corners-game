import { describe, expect, it } from 'vitest';
import reverseCoordinates from '../../src/utils/reverseCoordinate';
import { Checker, SequenceMember } from '@repo/shared/game';

describe('reverseCoordinates', () => {
  it('reverses checker array coordinates and preserves checker properties', () => {
    const checkers: Checker[] = [{ id: 0, row: 3, col: 5, color: 'white' }];

    const result: Checker[] = reverseCoordinates(checkers);

    expect(result).toEqual([{ id: 0, row: 4, col: 2, color: 'white' }]);
    expect(result).not.toBe(checkers);
    expect(result[0]).not.toBe(checkers[0]);
  });

  it('reverses one sequence member', () => {
    const member: SequenceMember = { row: 0, col: 7 };

    const result: SequenceMember = reverseCoordinates(member);

    expect(result).toEqual({ row: 7, col: 0 });
  });

  it('reverses one checker and preserves its type-specific properties', () => {
    const checker: Checker = {
      id: 12,
      row: 2,
      col: 6,
      color: 'black',
    };

    const result: Checker = reverseCoordinates(checker);

    expect(result).toEqual({
      id: 12,
      row: 5,
      col: 1,
      color: 'black',
    });
  });

  it('reverses a sequence member array', () => {
    const sequence: SequenceMember[] = [
      { row: 0, col: 1 },
      { row: 7, col: 6 },
    ];

    const result: SequenceMember[] = reverseCoordinates(sequence);

    expect(result).toEqual([
      { row: 7, col: 6 },
      { row: 0, col: 1 },
    ]);
  });
});
