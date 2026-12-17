import { describe, expect, it, vi } from 'vitest';
import GameManager from '../../../src/socket/socketManager/gameManager';
import Game from '../../../src/socket/socketManager/game';
import { ClickStatus } from '@repo/shared/game';
import { MoveSequence } from '@repo/shared/socketEvents';

describe('GameManager', () => {
  it('should create new game and return ids of players with addGame method', () => {
    const room = {
      id: 'roomId',
      owner: { id: 'user-1', username: 'username-1' },
      guest: { id: 'user-2', username: 'username-2' },
    };

    const gameManager = new GameManager();

    const result = gameManager.addGame(room);

    expect(result).toEqual(['user-1', 'user-2']);
  });

  it('should return undefined if guest is not exist in room', () => {
    const room = {
      id: 'roomId',
      owner: { id: 'user-1', username: 'username-1' },
      guest: null,
    };

    const gameManager = new GameManager();

    const result = gameManager.addGame(room);

    expect(result).toBeUndefined();
  });

  it('should return true if user is owner in any game', () => {
    const room = {
      id: 'roomId',
      owner: { id: 'user-1', username: 'username-1' },
      guest: { id: 'user-2', username: 'username-2' },
    };

    const gameManager = new GameManager();
    gameManager.addGame(room);

    const result = gameManager.hasPlayer('user-1');

    expect(result).toBeTruthy();
  });

  it('should return true if user is guest in any game', () => {
    const room = {
      id: 'roomId',
      owner: { id: 'user-1', username: 'username-1' },
      guest: { id: 'user-2', username: 'username-2' },
    };

    const gameManager = new GameManager();
    gameManager.addGame(room);

    const result = gameManager.hasPlayer('user-2');

    expect(result).toBeTruthy();
  });

  it('should return gameData by userId', () => {
    const game = new Game({
      owner: { id: 'user-1', username: 'User1' },
      guest: { id: 'user-2', username: 'User2' },
    });
    const gameData = game.getGameState('user-1');

    const gameManager = new GameManager();
    gameManager['games'] = [game];

    const result = gameManager.getGameState('user-1');

    expect(result).toEqual(gameData);
  });

  it('should return undefined if game is not exist', () => {
    const gameManager = new GameManager();
    gameManager['games'] = [];

    const result = gameManager.getGameState('user-1');

    expect(result).toBeUndefined();
  });

  it('should return clickStatus', () => {
    const gameManager = new GameManager();

    const result1 = gameManager.getClickStatus('user-1', 0, 0);
    expect(result1).toBeUndefined();

    gameManager['games'] = [
      new Game({
        owner: { id: 'user-1', username: 'username-1' },
        guest: { id: 'user-2', username: 'username-2' },
      }),
    ];

    const clickStatus = {
      row: 0,
      col: 0,
      status: 'select-cell',
      text: '1',
    };

    const spyOn = vi
      .spyOn(Game.prototype, 'getClickStatus')
      .mockImplementation(() => clickStatus as ClickStatus);

    const result2 = gameManager.getClickStatus('user-1', 0, 0);

    expect(result2).toEqual(clickStatus);

    spyOn.mockRestore();
  });

  it('should end alert', () => {
    const gameManager = new GameManager();

    const spyOn = vi
      .spyOn(Game.prototype, 'endOfAlert')
      .mockImplementation(() => {});

    gameManager.endOfAlert('user-1');

    expect(spyOn).not.toHaveBeenCalled();

    gameManager['games'] = [
      new Game({
        owner: { id: 'user-1', username: 'username-1' },
        guest: { id: 'user-2', username: 'username-2' },
      }),
    ];

    gameManager.endOfAlert('user-1');

    expect(spyOn).toHaveBeenCalled();

    spyOn.mockRestore();
  });

  it('should return resetSequence', () => {
    const gameManager = new GameManager();

    const result1 = gameManager.getResetSequence('user-1');
    expect(result1).toBeUndefined();

    gameManager['games'] = [
      new Game({
        owner: { id: 'user-1', username: 'username-1' },
        guest: { id: 'user-2', username: 'username-2' },
      }),
    ];

    const sequence = [
      { row: 0, col: 0 },
      { row: 1, col: 0 },
    ];

    const spyOn = vi
      .spyOn(Game.prototype, 'getResetSequence')
      .mockImplementation(() => sequence);

    const result2 = gameManager.getResetSequence('user-1');

    expect(result2).toEqual(sequence);

    spyOn.mockRestore();
  });

  it('should return moveSequences', () => {
    const gameManager = new GameManager();

    const result1 = gameManager.getMoveSequences('user-1');
    expect(result1).toBeUndefined();

    gameManager['games'] = [
      new Game({
        owner: { id: 'user-1', username: 'username-1' },
        guest: { id: 'user-2', username: 'username-2' },
      }),
    ];

    const sequences = [
      {
        userId: 'user-1',
        checker: { id: 0, row: 0, col: 0, color: 'white' },
        sequence: [
          { row: 0, col: 0 },
          { row: 1, col: 0 },
        ],
      },
      {
        userId: 'user-2',
        checker: { id: 0, row: 7, col: 7, color: 'white' },
        sequence: [
          { row: 7, col: 7 },
          { row: 6, col: 7 },
        ],
      },
    ];

    const spyOn = vi
      .spyOn(Game.prototype, 'getMoveSequences')
      .mockImplementation(() => sequences as MoveSequence[]);

    const result2 = gameManager.getMoveSequences('user-1');

    expect(result2).toEqual(sequences);

    spyOn.mockRestore();
  });
});
