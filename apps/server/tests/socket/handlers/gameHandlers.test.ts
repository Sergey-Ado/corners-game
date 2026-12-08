import { describe, expect, it, vi } from 'vitest';
import { sendGameState } from '../../../src/socket/handlers/gameHandlers';
import { HandlerData } from '../../../src/types/types';
import { Socket } from 'socket.io';
import { SocketManager } from '../../../src/socket/socketManager/socketManager';
import { GameState } from '@repo/shared/game';

const socket = {
  data: {
    userId: 'userId',
  },
};

const handlerData: Partial<HandlerData> = {
  socket: socket as Socket,
  socketManager: new SocketManager(),
};

const mockSender = vi.fn();

vi.mock('../../../src/utils/sender', () => ({
  default: (): any => mockSender,
}));

describe('sendGameState', () => {
  it('should return function', () => {
    const resultFunction = sendGameState(handlerData as HandlerData);

    expect(resultFunction).toEqual(expect.any(Function));
  });

  it('should call sender with gameState', () => {
    const gameState: Partial<GameState> = { currentMove: 1 };

    const spy = vi
      .spyOn(SocketManager.prototype, 'getGameState')
      .mockImplementation(() => {
        return { gameState: gameState as GameState };
      });

    const resultFunction = sendGameState(handlerData as HandlerData);
    resultFunction();

    expect(mockSender).toHaveBeenCalledWith(['userId'], 'game:send-state', {
      gameState,
    });

    spy.mockRestore();
  });

  it('should not call sender if getGameState return undefined', () => {
    const spy = vi
      .spyOn(SocketManager.prototype, 'getGameState')
      .mockImplementation(() => {
        return undefined;
      });

    const resultFunction = sendGameState(handlerData as HandlerData);
    resultFunction();

    expect(mockSender).not.toHaveBeenCalled();

    spy.mockRestore();
  });
});
