import { TypedSocket } from '@/types/general.types';
import { Checker, GameState } from '@repo/shared/game';
import { RoomData, RoomState } from '@repo/shared/room';
import { describe, expect, it, vi } from 'vitest';

describe('getRouterLoader', () => {
  it('should ask lobby state and return rooms from socket response', async () => {
    const roomData: RoomData[] = [
      { id: 'room-1', owner: { id: 'user-1', username: 'User' }, guest: null },
    ];
    const roomState: RoomState = {
      roomData,
      waitRoom: null,
    };

    let sendState: ((payload: { roomState: RoomState }) => void) | undefined;

    const socket = {
      emit: vi.fn(),
      on: vi.fn(
        (
          event: string,
          handler: (payload: { roomState: RoomState }) => void
        ) => {
          if (event === 'lobby:send-state') {
            sendState = handler;
          }
        }
      ),
    } as unknown as TypedSocket;

    const { default: getRouterLoader } = await import('./routerLoaders');
    const { lobbyLoader } = getRouterLoader(socket);

    const resultPromise = lobbyLoader();

    expect(socket.emit).toHaveBeenCalledWith('lobby:ask-state');
    expect(socket.on).toHaveBeenCalledWith(
      'lobby:send-state',
      expect.any(Function)
    );

    if (!sendState) {
      throw new Error('Handler of lobby:send-state is not registered');
    }

    sendState({ roomState });

    await expect(resultPromise).resolves.toEqual({ roomState, socket });
  });

  it('should ask game state and return game state from socket response', async () => {
    const gameState: GameState = {
      currentPlayer: { id: 'user-1', username: 'User1' },
      currentMove: 1,
      playerColor: 'white',
      checkers: [] as Checker[],
    };

    let sendState: ((payload: { gameState: GameState }) => void) | undefined;

    const socket = {
      emit: vi.fn(),
      on: vi.fn(
        (
          event: string,
          handler: (payload: { gameState: GameState }) => void
        ) => {
          if (event === 'game:send-state') {
            sendState = handler;
          }
        }
      ),
    } as unknown as TypedSocket;

    const { default: getRouterLoader } = await import('./routerLoaders');
    const { gameLoader } = getRouterLoader(socket);

    const resultPromise = gameLoader();

    expect(socket.emit).toHaveBeenCalledWith('game:ask-state');
    expect(socket.on).toHaveBeenCalledWith(
      'game:send-state',
      expect.any(Function)
    );

    if (!sendState) {
      throw new Error('Handler of game:send-state is not registered');
    }

    sendState({ gameState });

    await expect(resultPromise).resolves.toEqual({ gameState, socket });
  });
});
