import { RoomData } from '@repo/shared/room';
import Game from './game.ts';
import { GameData } from '@repo/shared/game';

export default class GameManager {
  private games: Game[] = [];

  public setGames(mockGames: GameData[]): void {
    this.games = mockGames.map(mockGame => {
      const { owner, guest } = mockGame;

      const room = { owner, guest };
      return room;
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
      game => game.owner.id === userId || game.guest.id === userId
    );
  }
}
