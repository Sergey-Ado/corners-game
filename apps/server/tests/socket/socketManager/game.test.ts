import { describe, expect, it } from 'vitest';
import Game from '../../../src/socket/socketManager/game';
import { SocketErrors } from '@repo/shared/socketEvents';

const owner = { id: 'user-1', username: 'username-1' };
const guest = { id: 'user-2', username: 'username-2' };

describe('Game', () => {
  it('should remember owner and guest', () => {
    const game = new Game({ owner, guest });

    expect(game.whitePlayer).toEqual(owner);
    expect(game.blackPlayer).toEqual(guest);
  });

  it('should return gameState for white player using getGameData', () => {
    const game = new Game({ owner, guest });

    const result = game.getGameState('user-1');

    expect(result.playerColor).toBe('white');
    expect(result.currentMove).toBe(1);
    expect(result.currentPlayer).toEqual(owner);
  });

  it('should return gameState for black player using getGameData', () => {
    const game = new Game({ owner, guest });

    const result = game.getGameState('user-2');

    expect(result.playerColor).toBe('black');
    expect(result.currentMove).toBe(1);
    expect(result.currentPlayer).toEqual(owner);
    expect(result.checkers[0].row).toBe(7);
    expect(result.checkers[0].col).toBe(7);
  });

  it('should return blackMove as currentMove if current player is black', () => {
    const game = new Game({ owner, guest });
    game['currentPlayer'] = guest;

    const result = game.getGameState('user-2');

    expect(result.currentMove).toBe(0);
  });

  it('should return true if player is guest of game', () => {
    const game = new Game({ owner, guest });

    const result = game.hasPlayer('user-2');

    expect(result).toBeTruthy();
  });

  it('should return undefined using getClickStatus method if player is not current', () => {
    const game = new Game({ owner, guest });

    game['currentPlayer'] = guest;

    const result = game.getClickStatus('user-1', 0, 0);

    expect(result).toBeUndefined();
  });

  it('should return undefined using getClickStatus method if canClick is false', () => {
    const game = new Game({ owner, guest });

    game['canClick'] = false;

    const result = game.getClickStatus('user-1', 0, 0);

    expect(result).toBeUndefined();
  });

  it('should return select-checker status using getClickStatus if first click was done on unselected checker', () => {
    const game = new Game({ owner, guest });

    const result = game.getClickStatus('user-1', 4, 3);

    expect(game['sequence']).toEqual([{ row: 4, col: 3 }]);
    expect(result).toEqual({
      row: 4,
      col: 3,
      status: 'select-checker',
      text: '',
    });
  });

  it('should return unselect-checker status using getClickStatus if second click was done on selected checker', () => {
    const game = new Game({ owner, guest });
    game['sequence'] = [{ row: 4, col: 3 }];

    const result = game.getClickStatus('user-1', 4, 3);

    expect(game['sequence']).toEqual([]);
    expect(result).toEqual({
      row: 4,
      col: 3,
      status: 'unselect-checker',
      text: '',
    });
  });

  it('should return select-cell status using getClickStatus if click was done on near cell', () => {
    const game = new Game({ owner, guest });
    game['sequence'] = [{ row: 4, col: 3 }];

    const result = game.getClickStatus('user-1', 4, 2);

    expect(game['sequence']).toEqual([
      { row: 4, col: 3 },
      { row: 4, col: 2 },
    ]);
    expect(result).toEqual({
      row: 4,
      col: 2,
      status: 'select-cell',
      text: '1',
    });
  });

  it('should return select-cell status using getClickStatus if click was done behind checker', () => {
    const game = new Game({ owner, guest });
    game['sequence'] = [{ row: 6, col: 6 }];

    const result = game.getClickStatus('user-1', 4, 6);

    expect(game['sequence']).toEqual([
      { row: 6, col: 6 },
      { row: 4, col: 6 },
    ]);
    expect(result).toEqual({
      row: 4,
      col: 6,
      status: 'select-cell',
      text: '1',
    });
  });

  it('should return select-cell status using getClickStatus if click was done on last cell', () => {
    const game = new Game({ owner, guest });
    game['sequence'] = [
      { row: 6, col: 6 },
      { row: 4, col: 6 },
    ];

    const result = game.getClickStatus('user-1', 4, 6);

    expect(game['sequence']).toEqual([{ row: 6, col: 6 }]);
    expect(result).toEqual({
      row: 4,
      col: 6,
      status: 'unselect-cell',
      text: '',
    });
  });

  it('should not change stepType if sequence has more two cells', () => {
    const game = new Game({ owner, guest });
    game['sequence'] = [
      { row: 6, col: 6 },
      { row: 4, col: 6 },
      { row: 4, col: 4 },
    ];
    game['stepType'] = 'jump';

    game.getClickStatus('user-1', 4, 4);

    expect(game['stepType']).toBe('jump');
  });

  it('should return alert status if click was done on incorrect cell', () => {
    const game = new Game({ owner, guest });

    const result = game.getClickStatus('user-1', 0, 0);

    expect(result).toEqual({
      row: 0,
      col: 0,
      status: 'alert',
      text: '',
    });
  });

  it('should change canClick on true using endOfAlert method', () => {
    const game = new Game({ owner, guest });
    game['canClick'] = false;

    game.endOfAlert();

    expect(game['canClick']).toBeTruthy();
  });

  it('should return current sequence and clear it using getResetSequence method', () => {
    const game = new Game({ owner, guest });

    const sequence = [
      { row: 0, col: 0 },
      { row: 1, col: 0 },
    ];
    game['sequence'] = sequence;

    const result = game.getResetSequence();

    expect(result).toEqual(sequence);
    expect(game['sequence']).toEqual([]);
  });

  it('should return SocketErrors.SHORT_SEQUENCE using getMoveSequence method if sequence has less two member', () => {
    const game = new Game({ owner, guest });

    const result = game.getMoveSequences();

    expect(result).toBe(SocketErrors.SHORT_SEQUENCE);
  });

  it('should return SocketErrors.SHORT_SEQUENCE using getMoveSequence method if there is not checker in first member of sequence', () => {
    const game = new Game({ owner, guest });
    game['sequence'] = [
      { row: 7, col: 0 },
      { row: 6, col: 0 },
    ];
    console.log(game['checkers']);

    const result = game.getMoveSequences();

    expect(result).toBe(SocketErrors.SHORT_SEQUENCE);
  });

  it('should return sequence for both player using getMoveSequence method', () => {
    const game = new Game({ owner, guest });
    const sequence = [
      { row: 6, col: 6 },
      { row: 4, col: 6 },
    ];
    const sequenceForOpponent = [
      { row: 1, col: 1 },
      { row: 3, col: 1 },
    ];
    const checker = { id: 18, row: 6, col: 6, color: 'white' };
    const checkerForOpponent = { id: 18, row: 1, col: 1, color: 'white' };

    game['sequence'] = sequence;

    const result = game.getMoveSequences();

    expect(result).toEqual([
      { userId: 'user-1', checker, sequence },
      {
        userId: 'user-2',
        checker: checkerForOpponent,
        sequence: sequenceForOpponent,
      },
    ]);
  });
});
