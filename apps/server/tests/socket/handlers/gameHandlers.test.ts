import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  sendClickStatus,
  sendEndOfAlert,
  sendGameState,
  sendMoveSequences,
  sendResetSequence,
} from '../../../src/socket/handlers/gameHandlers';
import { HandlerData } from '../../../src/types/types';
import { Socket } from 'socket.io';
import { SocketManager } from '../../../src/socket/socketManager/socketManager';
import { Checker, GameState, SequenceMember } from '@repo/shared/game';
import { ClickStatus } from '@repo/shared/game';
import { MoveSequence, SocketErrors } from '@repo/shared/socketEvents';

const socket = {
  data: {
    userId: 'userId',
  },
};

const mockMethod = vi.fn();

const mockSocketManager: Partial<SocketManager> = {
  getGameState: mockMethod,
  getClickStatus: mockMethod,
  endOfAlert: mockMethod,
  getResetSequence: mockMethod,
  getMoveSequences: mockMethod,
};

const handlerData: Partial<HandlerData> = {
  socket: socket as Socket,
  socketManager: mockSocketManager as SocketManager,
};

const mockSender = vi.fn();

vi.mock('../../../src/utils/sender', () => ({
  default: (): any => mockSender,
}));

beforeEach(() => {
  vi.resetAllMocks();
});

describe('sendGameState', () => {
  it('should return function', () => {
    const resultFunction = sendGameState(handlerData as HandlerData);

    expect(resultFunction).toEqual(expect.any(Function));
  });

  it('should call sender with gameState', () => {
    const gameState: Partial<GameState> = { currentMove: 1 };

    mockMethod.mockReturnValue({ gameState });

    const resultFunction = sendGameState(handlerData as HandlerData);
    resultFunction();

    expect(mockSender).toHaveBeenCalledWith(['userId'], 'game:send-state', {
      gameState,
    });
  });

  it('should not call sender if getGameState return undefined', () => {
    mockMethod.mockReturnValue(undefined);

    const resultFunction = sendGameState(handlerData as HandlerData);
    resultFunction();

    expect(mockSender).not.toHaveBeenCalled();
  });
});

describe('sendClickStatus', () => {
  it('should return function', () => {
    const resultFunction = sendClickStatus(handlerData as HandlerData);

    expect(resultFunction).toEqual(expect.any(Function));
  });

  it('should call sender with clickStatus', () => {
    const clickStatus: Partial<ClickStatus> = {
      row: 0,
      col: 0,
      status: 'alert',
      text: '',
    };

    mockMethod.mockReturnValue({ clickStatus });

    const resultFunction = sendClickStatus(handlerData as HandlerData);
    resultFunction({ row: 0, col: 0 });

    expect(mockSender).toHaveBeenCalledWith(
      ['userId'],
      'game:send-click-status',
      {
        clickStatus,
      }
    );
  });

  it('should not call sender if getClickStatus return undefined', () => {
    mockMethod.mockReturnValue(undefined);

    const resultFunction = sendClickStatus(handlerData as HandlerData);
    resultFunction({ row: 0, col: 0 });

    expect(mockSender).not.toHaveBeenCalled();
  });
});

describe('sendEndOfAlert', () => {
  it('should return function', () => {
    const resultFunction = sendEndOfAlert(handlerData as HandlerData);

    expect(resultFunction).toEqual(expect.any(Function));
  });

  it('should call socketManager.endOfAlert', () => {
    const resultFunction = sendEndOfAlert(handlerData as HandlerData);
    resultFunction();

    expect(mockMethod).toHaveBeenCalledWith('userId');
  });
});

describe('sendResetSequence', () => {
  it('should return function', () => {
    const resultFunction = sendResetSequence(handlerData as HandlerData);

    expect(resultFunction).toEqual(expect.any(Function));
  });

  it('should call sender with resetSequence', () => {
    const resetSequence: Partial<SequenceMember[]> = [
      { row: 0, col: 1 },
      { row: 1, col: 0 },
    ];

    mockMethod.mockReturnValue({ resetSequence });

    const resultFunction = sendResetSequence(handlerData as HandlerData);
    resultFunction();

    expect(mockSender).toHaveBeenCalledWith(
      ['userId'],
      'game:send-reset-sequence',
      {
        sequence: resetSequence,
      }
    );
  });

  it('should not call sender if getResetSequence return undefined', () => {
    mockMethod.mockReturnValue(undefined);

    const resultFunction = sendResetSequence(handlerData as HandlerData);
    resultFunction();

    expect(mockSender).not.toHaveBeenCalled();
  });
});

describe('sendMoveSequences', () => {
  it('should return function', () => {
    const resultFunction = sendMoveSequences(handlerData as HandlerData);

    expect(resultFunction).toEqual(expect.any(Function));
  });

  it('should call sender with moveSequence', () => {
    const checker: Checker = { id: 0, row: 0, col: 1, color: 'white' };
    const sequence: SequenceMember[] = [
      { row: 0, col: 1 },
      { row: 1, col: 1 },
    ];
    const moveSequences: MoveSequence[] = [
      { userId: 'userId1', checker, sequence },
      { userId: 'userId2', checker, sequence },
    ];

    mockMethod.mockReturnValue({ moveSequences });

    const resultFunction = sendMoveSequences(handlerData as HandlerData);
    resultFunction();

    expect(mockSender).toHaveBeenCalledWith(
      ['userId1'],
      'game:send-move-sequence',
      { checker, sequence }
    );
    expect(mockSender).toHaveBeenCalledWith(
      ['userId2'],
      'game:send-move-sequence',
      { checker, sequence }
    );
  });

  it('should call sender with message if message is define', () => {
    mockMethod.mockReturnValue({ message: SocketErrors.SHORT_SEQUENCE });

    const resultFunction = sendMoveSequences(handlerData as HandlerData);
    resultFunction();

    expect(mockSender).toHaveBeenCalledWith(['userId'], 'error', {
      message: SocketErrors.SHORT_SEQUENCE,
    });
  });

  it('should not call sender if getMoveSequence return undefined', () => {
    mockMethod.mockReturnValue(undefined);

    const resultFunction = sendMoveSequences(handlerData as HandlerData);
    resultFunction();

    expect(mockSender).not.toHaveBeenCalled();
  });
});
