import { Checker, CheckerColor, SequenceMember } from '@repo/shared/game';
import { StepType } from '../types/types.ts';

export default class CheckingClicksOnBoard {
  public constructor(
    private readonly row: number,
    private readonly col: number,
    private readonly color: CheckerColor,
    private readonly checker: Checker | undefined,
    private readonly chain: SequenceMember[],
    private readonly stepType: StepType
  ) {}

  public isFirstClickOnChecker(): boolean | undefined {
    return (
      this.checker &&
      this.checker.color === this.color &&
      this.chain.length === 0
    );
  }

  public isSecondClickOnChecker(): boolean | undefined {
    return (
      this.checker &&
      this.chain.length === 1 &&
      this.chain[0].row === this.row &&
      this.chain[0].col === this.col
    );
  }

  public isClickOnNearCell(): boolean | undefined {
    return (
      !this.checker &&
      this.chain.length === 1 &&
      ((Math.abs(this.row - this.chain[0].row) === 1 &&
        this.col === this.chain[0].col) ||
        (Math.abs(this.col - this.chain[0].col) === 1 &&
          this.row === this.chain[0].row))
    );
  }

  public isClickOnCellBehindChecker(checkers: Checker[]): boolean | undefined {
    if (this.checker || this.chain.length === 0 || this.stepType === 'shift')
      return false;

    const lastIndex = this.chain.length - 1;
    const deltaRow = Math.abs(this.row - this.chain[lastIndex].row);
    const deltaCol = Math.abs(this.col - this.chain[lastIndex].col);

    if (!(
      (deltaRow === 2 && deltaCol === 0) ||
      (deltaRow === 0 && deltaCol === 2)
    ))
      return false;

    const middleRow = (this.row + this.chain[lastIndex].row) / 2;
    const middleCol = (this.col + this.chain[lastIndex].col) / 2;
    const middleChecker = checkers.some(
      item => item.row === middleRow && item.col === middleCol
    );

    return (
      middleChecker &&
      this.chain.every(
        item => !(item.row === this.row && item.col === this.col)
      )
    );
  }

  public isClickOnLastCell(): boolean | undefined {
    if (this.chain.length < 2) return false;

    const lastIndex = this.chain.length - 1;

    return (
      this.row === this.chain[lastIndex].row &&
      this.col === this.chain[lastIndex].col
    );
  }
}
