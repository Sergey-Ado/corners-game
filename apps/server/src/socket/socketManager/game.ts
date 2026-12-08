import { Checker, GameConstants, GameState } from '@repo/shared/game';
import { Player } from '@repo/shared/user';
import reverseCoordinate from '../../utils/reverseCoordinate.ts';

export default class Game {
  private checkers: Checker[];
  private currentPlayer: Player;
  private whiteMove: number = 1;
  private blackMove: number = 0;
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
}
