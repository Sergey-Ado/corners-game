import { describe, expect, it } from 'vitest';
import reverseCoordinate from '../../src/utils/reverseCoordinate';
import { Checker } from '@repo/shared/game';

describe('reverseCoordinate', () => {
  it('should replace coordinates and save id and color', () => {
    const checkers: Checker[] = [{ id: 0, row: 3, col: 5, color: 'white' }];

    const result = reverseCoordinate(checkers);

    expect(result).toEqual([{ id: 0, row: 4, col: 2, color: 'white' }]);
  });
});
