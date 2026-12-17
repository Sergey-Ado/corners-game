import { describe, expect, it } from 'vitest';
import CheckingClicksOnBoard from '../../../server/src/utils/checkingClicksOnBoard';

describe('CheckingClicksOnBoard', () => {
  it('should return true using isFirstClickOnChecker if chain is clean and click on checker', () => {
    const checkingClicks = new CheckingClicksOnBoard(
      0,
      0,
      'white',
      { id: 0, row: 0, col: 0, color: 'white' },
      [],
      'unknown'
    );

    const result = checkingClicks.isFirstClickOnChecker();

    expect(result).toBeTruthy();
  });

  it('should return true using isSecondClickOnChecker if there is one checker in chain and click on this checker', () => {
    const checkingClicks = new CheckingClicksOnBoard(
      0,
      0,
      'white',
      { id: 0, row: 0, col: 0, color: 'white' },
      [{ row: 0, col: 0 }],
      'unknown'
    );

    const result = checkingClicks.isSecondClickOnChecker();

    expect(result).toBeTruthy();
  });

  it('should return true using isClickOnNearCell if chain has one object and click on cell adjacent vertically', () => {
    const checkingClicks = new CheckingClicksOnBoard(
      1,
      0,
      'white',
      undefined,
      [{ row: 0, col: 0 }],
      'unknown'
    );

    const result = checkingClicks.isClickOnNearCell();

    expect(result).toBeTruthy();
  });

  it('should return true using isClickOnNearCell if chain has one object and click on cell adjacent horizontally', () => {
    const checkingClicks = new CheckingClicksOnBoard(
      0,
      1,
      'white',
      undefined,
      [{ row: 0, col: 0 }],
      'unknown'
    );

    const result = checkingClicks.isClickOnNearCell();

    expect(result).toBeTruthy();
  });

  it('should return true using isClickOnCellBehindChecker if chain has one or more objects and click on cell behind checker vertically', () => {
    const checkingClicks = new CheckingClicksOnBoard(
      2,
      0,
      'white',
      undefined,
      [{ row: 0, col: 0 }],
      'unknown'
    );

    const result = checkingClicks.isClickOnCellBehindChecker([
      { id: 1, row: 1, col: 0, color: 'white' },
    ]);

    expect(result).toBeTruthy();
  });

  it('should return true using isClickOnCellBehindChecker if chain has one or more objects and click on cell behind checker horizontally', () => {
    const checkingClicks = new CheckingClicksOnBoard(
      0,
      2,
      'white',
      undefined,
      [{ row: 0, col: 0 }],
      'unknown'
    );

    const result = checkingClicks.isClickOnCellBehindChecker([
      { id: 1, row: 0, col: 1, color: 'white' },
    ]);

    expect(result).toBeTruthy();
  });

  it('should return false using isClickOnCellBehindChecker if cell has checker', () => {
    const checkingClicks = new CheckingClicksOnBoard(
      2,
      0,
      'white',
      { id: 0, row: 2, col: 0, color: 'white' },
      [{ row: 0, col: 0 }],
      'unknown'
    );

    const result = checkingClicks.isClickOnCellBehindChecker([
      { id: 1, row: 1, col: 0, color: 'white' },
    ]);

    expect(result).toBeFalsy();
  });

  it('should return false using isClickOnCellBehindChecker if cell is not behind checker', () => {
    const checkingClicks = new CheckingClicksOnBoard(
      3,
      0,
      'white',
      undefined,
      [{ row: 0, col: 0 }],
      'unknown'
    );

    const result = checkingClicks.isClickOnCellBehindChecker([
      { id: 1, row: 1, col: 0, color: 'white' },
    ]);

    expect(result).toBeFalsy();
  });

  it('should return true using isClickOnLastCell if click on last cell', () => {
    const checkingClicks = new CheckingClicksOnBoard(
      1,
      0,
      'white',
      undefined,
      [
        { row: 0, col: 0 },
        { row: 1, col: 0 },
      ],
      'shift'
    );

    const result = checkingClicks.isClickOnLastCell();

    expect(result).toBeTruthy();
  });

  it('should return false using isClickOnLastCell if chain has fewer than two cells', () => {
    const checkingClicks = new CheckingClicksOnBoard(
      1,
      0,
      'white',
      undefined,
      [{ row: 0, col: 0 }],
      'shift'
    );

    const result = checkingClicks.isClickOnLastCell();

    expect(result).toBeFalsy();
  });
});
