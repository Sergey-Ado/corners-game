import { describe, expect, it } from 'vitest';
import Game from '../../../src/socket/socketManager/game';

describe('Game', () => {
  it('should remember owner and guest', () => {
    const owner = { id: 'user-1', username: 'username-1' };
    const guest = { id: 'user-2', username: 'username-2' };

    const game = new Game({ owner, guest });

    expect(game.whitePlayer).toEqual(owner);
    expect(game.blackPlayer).toEqual(guest);
  });

  it('should return gameState for white player using getGameData', () => {
    const owner = { id: 'user-1', username: 'username-1' };
    const guest = { id: 'user-2', username: 'username-2' };

    const game = new Game({ owner, guest });

    const result = game.getGameState('user-1');

    expect(result.playerColor).toBe('white');
    expect(result.currentMove).toBe(1);
    expect(result.currentPlayer).toEqual(owner);
  });

  it('should return gameState for black player using getGameData', () => {
    const owner = { id: 'user-1', username: 'username-1' };
    const guest = { id: 'user-2', username: 'username-2' };

    const game = new Game({ owner, guest });

    const result = game.getGameState('user-2');

    expect(result.playerColor).toBe('black');
    expect(result.currentMove).toBe(1);
    expect(result.currentPlayer).toEqual(owner);
    expect(result.checkers[0].row).toBe(7);
    expect(result.checkers[0].col).toBe(7);
  });

  it('should return blackMove as currentMove if current player is black', () => {
    const owner = { id: 'user-1', username: 'username-1' };
    const guest = { id: 'user-2', username: 'username-2' };

    const game = new Game({ owner, guest });
    game['currentPlayer'] = guest;

    const result = game.getGameState('user-2');

    expect(result.currentMove).toBe(0);
  });

  it('should return true if player is guest of game', () => {
    const owner = { id: 'user-1', username: 'username-1' };
    const guest = { id: 'user-2', username: 'username-2' };

    const game = new Game({ owner, guest });

    const result = game.hasPlayer('user-2');

    expect(result).toBeTruthy();
  });
});
