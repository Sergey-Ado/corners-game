import {
  Checker,
  ClickStatus,
  GameConstants,
  GameState,
  SequenceMember,
} from '@repo/shared/game';
import { Player } from '@repo/shared/user';
import reverseCoordinate from '../../utils/reverseCoordinate.ts';
import CheckingClicksOnBoard from '../../utils/checkingClicksOnBoard.ts';
import { StepType } from '../../types/types.ts';
import { MoveSequence, SocketErrors } from '@repo/shared/socketEvents';
import reverseCoordinates from '../../utils/reverseCoordinate.ts';

export default class Game {
  private checkers: Checker[];
  private currentPlayer: Player;
  private whiteMove: number = 1;
  private blackMove: number = 0;
  private sequence: SequenceMember[] = [];
  private canClick = true;
  private stepType: StepType = 'unknown';
  public whitePlayer: Player;
  public blackPlayer: Player;

  public constructor({ owner, guest }: { owner: Player; guest: Player }) {
    this.whitePlayer = owner;
    this.blackPlayer = guest;

    this.checkers = Array.from(
      { length: GameConstants.CHECKER_COUNT },
      (_, index) => {
        const row = Math.floor(index / 4) + (index < 12 ? 0 : 2);
        const col = (index % 4) + (index < 12 ? 0 : 4);

        return {
          id: index,
          row,
          col,
          color: index < 12 ? 'black' : 'white',
        };
      }
    );
    this.checkers[13].row = 4;
    this.checkers[12].row = 4;
    this.checkers[12].col = 3;

    this.currentPlayer = this.whitePlayer;
  }

  public getGameState(userId: string): GameState {
    const playerColor = userId === this.whitePlayer.id ? 'white' : 'black';
    const currentMove =
      this.currentPlayer.id === this.whitePlayer.id
        ? this.whiteMove
        : this.blackMove;
    const checkers =
      userId === this.whitePlayer.id
        ? this.checkers
        : reverseCoordinate(this.checkers);

    return {
      currentPlayer: this.currentPlayer,
      currentMove,
      checkers,
      playerColor,
    };
  }

  public hasPlayer(userId: string): boolean {
    return this.whitePlayer.id === userId || this.blackPlayer.id === userId;
  }

  public getClickStatus(
    userId: string,
    row: number,
    col: number
  ): ClickStatus | undefined {
    if (userId !== this.currentPlayer.id || !this.canClick) return;

    const checker = this.checkers.find(
      item => item.row === row && item.col === col
    );

    const checkingClicks = new CheckingClicksOnBoard(
      row,
      col,
      'white',
      checker,
      this.sequence,
      this.stepType
    );

    if (checker && checkingClicks.isFirstClickOnChecker()) {
      this.sequence.push({ row, col });
      return { row, col, status: 'select-checker', text: '' };
    }

    if (checker && checkingClicks.isSecondClickOnChecker()) {
      this.sequence.pop();
      return { row, col, status: 'unselect-checker', text: '' };
    }

    if (checkingClicks.isClickOnNearCell()) {
      this.stepType = 'shift';
      this.sequence.push({ row, col });
      return {
        row,
        col,
        status: 'select-cell',
        text: String(this.sequence.length - 1),
      };
    }

    if (checkingClicks.isClickOnCellBehindChecker(this.checkers)) {
      this.stepType = 'jump';
      this.sequence.push({ row, col });
      return {
        row,
        col,
        status: 'select-cell',
        text: String(this.sequence.length - 1),
      };
    }

    if (checkingClicks.isClickOnLastCell()) {
      this.sequence.pop();
      if (this.sequence.length === 1) this.stepType = 'unknown';
      return { row, col, status: 'unselect-cell', text: '' };
    }

    this.canClick = false;

    return { row, col, status: 'alert', text: '' };
  }

  public endOfAlert(): void {
    this.canClick = true;
  }

  public getResetSequence(): SequenceMember[] {
    const sequence = structuredClone(this.sequence);

    this.sequence = [];

    return sequence;
  }

  public getMoveSequences(): MoveSequence[] | SocketErrors {
    if (this.sequence.length < 2) return SocketErrors.SHORT_SEQUENCE;

    const { row, col } = this.sequence[0];
    const checker = this.checkers.find(
      item => item.row === row && item.col === col
    );

    if (!checker) return SocketErrors.SHORT_SEQUENCE;

    return [
      {
        userId: this.whitePlayer.id,
        checker,
        sequence: this.sequence,
      },
      {
        userId: this.blackPlayer.id,
        checker: reverseCoordinates(checker),
        sequence: reverseCoordinates(this.sequence),
      },
    ];
  }
}
