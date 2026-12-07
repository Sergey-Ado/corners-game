import { RoomData } from '@repo/shared/room';
import Game from './game.ts';
import { GameInputData, GameState } from '@repo/shared/game';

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

  public getGameData(userId: string): GameState | undefined {
    const game = this.games.find(game => game.hasPlayer(userId));

    if (game) return game.getGameData(userId);
  }
}
