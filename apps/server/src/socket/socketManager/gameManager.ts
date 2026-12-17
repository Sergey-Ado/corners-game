import { RoomData } from '@repo/shared/room';
import Game from './game.ts';
import {
  ClickStatus,
  GameInputData,
  GameState,
  SequenceMember,
} from '@repo/shared/game';
import { MoveSequence, SocketErrors } from '@repo/shared/socketEvents';

export default class GameManager {
  private games: Game[] = [];

  public setGames(mockGames: GameInputData[]): void {
    this.games = mockGames.map(mockGame => {
      const { owner, guest } = mockGame;

      return new Game({ owner, guest });
    });
  }

  public addGame(room: RoomData): string[] | undefined {
    if (!room.guest) return;

    const { owner, guest } = room;

    this.games.push(new Game({ owner, guest }));

    return [owner.id, guest.id];
  }

  public hasPlayer(userId: string): boolean {
    return this.games.some(
      game => game.whitePlayer.id === userId || game.blackPlayer.id === userId
    );
  }

  public getGameState(userId: string): GameState | undefined {
    const game = this.games.find(game => game.hasPlayer(userId));

    if (!game) return;

    return game.getGameState(userId);
  }

  public getClickStatus(
    userId: string,
    row: number,
    col: number
  ): ClickStatus | undefined {
    const game = this.games.find(game => game.hasPlayer(userId));

    if (!game) return;

    return game.getClickStatus(userId, row, col);
  }

  public endOfAlert(userId: string): void {
    const game = this.games.find(game => game.hasPlayer(userId));

    if (!game) return;

    game.endOfAlert();
  }

  public getResetSequence(userId: string): SequenceMember[] | undefined {
    const game = this.games.find(game => game.hasPlayer(userId));

    if (!game) return;

    return game.getResetSequence();
  }

  public getMoveSequences(
    userId: string
  ): MoveSequence[] | SocketErrors | undefined {
    const game = this.games.find(game => game.hasPlayer(userId));

    if (!game) return;

    return game.getMoveSequences();
  }
}
