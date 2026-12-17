import { describe, expect, it, vi } from 'vitest';
import { SocketManager } from '../../../src/socket/socketManager/socketManager.ts';
import { RoomData, RoomState } from '@repo/shared/room';
import {
  MoveSequence,
  SocketErrors,
  UserStatus,
} from '@repo/shared/socketEvents';
import RoomManager from '../../../src/socket/socketManager/roomManager.ts';
import GameManager from '../../../src/socket/socketManager/gameManager.ts';
import { ClickStatus, GameInputData } from '@repo/shared/game';
import Game from '../../../src/socket/socketManager/game.ts';

const mockRoomData: RoomData[] = [
  {
    id: 'room-1',
    owner: {
      id: 'userId-1',
      username: 'User-1',
    },
    guest: null,
  },
  {
    id: 'room-2',
    owner: {
      id: 'userId-2',
      username: 'User-2',
    },
    guest: null,
  },
];
const players = mockRoomData.map(room => room.owner);

const mockRoomState: RoomState = {
  roomData: mockRoomData,
  waitRoom: null,
};

const mockGameData: GameInputData[] = [
  {
    owner: { id: 'userId-3', username: 'User-3' },
    guest: { id: 'user-4', username: 'User-4' },
  },
];

describe('socketManager', () => {
  it('should set and return roomData', () => {
    const socketManager = new SocketManager();

    socketManager.initial(mockRoomData, mockGameData);

    const roomState = socketManager.getRoomState('room-1');

    expect(roomState).toEqual(mockRoomState);
  });

  it('should return in-lobby status using getUserStatus method if user is not in game', () => {
    const socketManager = new SocketManager();

    const status = socketManager.getUserStatus({
      id: 'userId-1',
      username: 'User-1',
    });

    expect(status).toBe(UserStatus.IN_LOBBY);
  });

  it('should return in-game status using getUserStatus if user is in game', () => {
    const socketManager = new SocketManager();

    const player = { id: 'user-1', username: 'username-1' };
    socketManager['gameManager']['games'] = [
      {
        whitePlayer: player,
        blackPlayer: { id: 'user-2', username: 'username-2' },
      } as Game,
    ];

    const result = socketManager.getUserStatus(player);

    expect(result).toBe(UserStatus.IN_GAME);
  });

  it('should add rooms and players to lobby using initial method', () => {
    const socketManager = new SocketManager();

    socketManager.initial(mockRoomData, mockGameData);

    expect(socketManager['roomManager']['rooms']).toEqual(mockRoomData);
    expect(socketManager['lobbyManager']['players']).toEqual(players);
  });

  it('should remove room and return ids of players in lobby', () => {
    const socketManager = new SocketManager();
    socketManager.initial(mockRoomData, mockGameData);

    const result = socketManager.removeRoom('room-1');

    expect(socketManager['roomManager']['rooms']).toEqual([mockRoomData[1]]);
    expect(result).toEqual({ lobbyPlayerIds: ['userId-1', 'userId-2'] });
  });

  it('should return undefined if room is not exits', () => {
    const socketManager = new SocketManager();

    const result = socketManager.removeRoom('room-1');

    expect(result).toBeUndefined();
  });

  it('should create room and return new room and ids of players in lobby using createRoom method', () => {
    const socketManager = new SocketManager();

    socketManager['lobbyManager']['players'] = [
      { id: 'user-1', username: 'username-1' },
      { id: 'user-2', username: 'username-2' },
    ];

    const result = socketManager.createRoom({
      id: 'user-1',
      username: 'username-1',
    });

    expect(result).toEqual({
      room: {
        id: expect.any(String),
        owner: {
          id: 'user-1',
          username: 'username-1',
        },
        guest: null,
      },
      lobbyPlayerIds: ['user-1', 'user-2'],
    });
  });

  it('should return undefined if player is not in lobby using createRoom method', () => {
    const socketManager = new SocketManager();

    const result = socketManager.createRoom({
      id: 'user-1',
      username: 'username-1',
    });

    expect(result).toBeUndefined();
  });

  it('should return undefined if player has room using createRoom method', () => {
    const socketManager = new SocketManager();

    socketManager['lobbyManager']['players'] = [
      { id: 'user-1', username: 'username-1' },
      { id: 'user-2', username: 'username-2' },
    ];
    socketManager['roomManager']['rooms'] = [
      {
        id: 'room-1',
        owner: { id: 'user-1', username: 'username-1' },
        guest: null,
      },
    ];

    const result = socketManager.createRoom({
      id: 'user-1',
      username: 'username-1',
    });

    expect(result).toBeUndefined();
  });

  it('should return room with guest using waitJoining method', () => {
    const socketManager = new SocketManager();

    socketManager['lobbyManager']['players'] = [
      { id: 'user-1', username: 'username-1' },
      { id: 'user-2', username: 'username-2' },
    ];
    const room = {
      id: 'room-1',
      owner: { id: 'user-1', username: 'username-1' },
      guest: null,
    };
    socketManager['roomManager']['rooms'] = [room];
    const guest = { id: 'user-2', username: 'username-2' };

    const result = socketManager.waitJoining('room-1', guest);

    expect(result).toEqual({
      room: { ...room, guest },
      lobbyPlayerIds: ['user-1', 'user-2'],
    });
  });

  it('should return undefined using waitJoining method if guest is not add to room', () => {
    const socketManager = new SocketManager();

    const guest = { id: 'user-2', username: 'username-2' };

    const spy = vi
      .spyOn(RoomManager.prototype, 'addGuest')
      .mockImplementation(() => undefined);

    const result = socketManager.waitJoining('room-1', guest);

    expect(result).toBeUndefined();

    spy.mockRestore();
  });

  it('should return room using cancelJoining method', () => {
    const socketManager = new SocketManager();

    socketManager['lobbyManager']['players'] = [
      { id: 'user-1', username: 'username-1' },
      { id: 'user-2', username: 'username-2' },
    ];
    const guest = { id: 'user-2', username: 'username-2' };
    const room = {
      id: 'room-1',
      owner: { id: 'user-1', username: 'username-1' },
      guest,
    };
    const oldRoom = { ...room };
    socketManager['roomManager']['rooms'] = [room];

    const result = socketManager.cancelJoining('user-1');

    expect(result).toEqual({
      room: oldRoom,
      lobbyPlayerIds: ['user-1', 'user-2'],
    });
  });

  it('should return undefined using cancelJoining method if guest is not remove from room', () => {
    const socketManager = new SocketManager();

    const spy = vi
      .spyOn(RoomManager.prototype, 'cancelJoining')
      .mockImplementation(() => undefined);

    const result = socketManager.cancelJoining('user-1');

    expect(result).toBeUndefined();

    spy.mockRestore();
  });

  it('should create new game and remove rooms of players using okJoining method', () => {
    const socketManager = new SocketManager();
    const player1 = { id: 'user-1', username: 'username-1' };
    const player2 = { id: 'user-2', username: 'username-2' };
    socketManager['roomManager']['rooms'] = [
      {
        id: 'room-1',
        owner: player1,
        guest: player2,
      },
      {
        id: 'room-2',
        owner: player2,
        guest: null,
      },
    ];
    socketManager['lobbyManager']['players'] = [player1, player2];

    const result = socketManager.okJoining('user-1');

    expect(result).toEqual({
      roomIds: ['room-1', 'room-2'],
      gamePlayerIds: ['user-1', 'user-2'],
      lobbyPlayerIds: [],
    });
    expect(socketManager['roomManager']['rooms']).toEqual([]);

    const game = socketManager['gameManager']['games'].find(game =>
      game.hasPlayer('user-1')
    );
    expect(game).not.toBeUndefined();
    expect(game?.whitePlayer).toEqual(player1);
    expect(game?.blackPlayer).toEqual(player2);
  });

  it('should return undefined using okJoining method if room is not exist', () => {
    const socketManager = new SocketManager();

    const result = socketManager.okJoining('userId');

    expect(result).toBeUndefined();
  });

  it('should return undefined using okJoining method if guest is not exist in room', () => {
    const socketManager = new SocketManager();
    socketManager['roomManager']['rooms'] = [
      {
        id: 'room-1',
        owner: { id: 'user-1', username: 'username-1' },
        guest: null,
      },
    ];

    const result = socketManager.okJoining('user-1');

    expect(result).toBeUndefined();
  });

  it('should not remove room of guest using okJoining method if this room is not exists', () => {
    const socketManager = new SocketManager();
    const player1 = { id: 'user-1', username: 'username-1' };
    const player2 = { id: 'user-2', username: 'username-2' };
    const player3 = { id: 'user-3', username: 'username-3' };
    socketManager['roomManager']['rooms'] = [
      {
        id: 'room-1',
        owner: player1,
        guest: player2,
      },
      {
        id: 'room-2',
        owner: player3,
        guest: null,
      },
    ];

    socketManager.okJoining('user-1');

    expect(socketManager['roomManager']['rooms']).toEqual([
      {
        id: 'room-2',
        owner: player3,
        guest: null,
      },
    ]);
  });

  it('should return undefined using okJoining method if new game did not create', () => {
    const socketManager = new SocketManager();
    const player1 = { id: 'user-1', username: 'username-1' };
    const player2 = { id: 'user-2', username: 'username-2' };
    socketManager['roomManager']['rooms'] = [
      {
        id: 'room-1',
        owner: player1,
        guest: player2,
      },
    ];

    const spy = vi
      .spyOn(GameManager.prototype, 'addGame')
      .mockImplementation(() => undefined);

    const result = socketManager.okJoining('user-1');

    expect(result).toBeUndefined();

    spy.mockRestore();
  });

  it('should return game state by userId', () => {
    const game = new Game({
      owner: { id: 'user-1', username: 'User1' },
      guest: { id: 'user-2', username: 'User2' },
    });
    const gameState = game.getGameState('user-1');

    const socketManager = new SocketManager();
    socketManager['gameManager']['games'] = [game];

    const result = socketManager.getGameState('user-1');

    expect(result).toEqual({ gameState });
  });

  it('should return undefined if game state is undefined', () => {
    const socketManager = new SocketManager();

    const result = socketManager.getGameState('user-1');

    expect(result).toBeUndefined();
  });

  it('should return clickStatus', () => {
    const socketManager = new SocketManager();

    const clickStatus: ClickStatus = {
      row: 0,
      col: 0,
      status: 'select-checker',
      text: '',
    };

    const spy = vi
      .spyOn(GameManager.prototype, 'getClickStatus')
      .mockImplementation(() => clickStatus as ClickStatus);

    const result = socketManager.getClickStatus('user-1', 0, 0);

    expect(result).toEqual({ clickStatus });

    spy.mockRestore();
  });

  it('should return undefined if clickStatus is undefined', () => {
    const socketManager = new SocketManager();

    const spy = vi
      .spyOn(GameManager.prototype, 'getClickStatus')
      .mockImplementation(() => undefined);

    const result = socketManager.getClickStatus('user-1', 0, 0);

    expect(result).toBeUndefined();

    spy.mockRestore();
  });

  it('should end alert', () => {
    const socketManager = new SocketManager();

    const spy = vi
      .spyOn(GameManager.prototype, 'endOfAlert')
      .mockImplementation(() => {});

    socketManager.endOfAlert('user-1');

    expect(spy).toHaveBeenCalled();

    spy.mockRestore();
  });

  it('should return resetSequence', () => {
    const socketManager = new SocketManager();

    const resetSequence = [
      { row: 0, col: 0 },
      { row: 1, col: 0 },
    ];

    const spy = vi
      .spyOn(GameManager.prototype, 'getResetSequence')
      .mockImplementation(() => resetSequence);

    const result = socketManager.getResetSequence('user-1');

    expect(result).toEqual({ resetSequence });

    spy.mockRestore();
  });

  it('should return undefined if resetSequence is undefined', () => {
    const socketManager = new SocketManager();

    const spy = vi
      .spyOn(GameManager.prototype, 'getResetSequence')
      .mockImplementation(() => undefined);

    const result = socketManager.getResetSequence('user-1');

    expect(result).toBeUndefined();

    spy.mockRestore();
  });

  it('should return moveSequences', () => {
    const socketManager = new SocketManager();

    const moveSequences = [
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

    const spy = vi
      .spyOn(GameManager.prototype, 'getMoveSequences')
      .mockImplementation(() => moveSequences as MoveSequence[]);

    const result = socketManager.getMoveSequences('user-1');

    expect(result).toEqual({ moveSequences });

    spy.mockRestore();
  });

  it('should return message if moveSequence is string', () => {
    const socketManager = new SocketManager();

    const moveSequences = SocketErrors.SHORT_SEQUENCE;

    const spy = vi
      .spyOn(GameManager.prototype, 'getMoveSequences')
      .mockImplementation(() => moveSequences);

    const result = socketManager.getMoveSequences('user-1');

    expect(result).toEqual({ moveSequences: [], message: moveSequences });

    spy.mockRestore();
  });

  it('should return undefined if moveSequences is undefined', () => {
    const socketManager = new SocketManager();

    const spy = vi
      .spyOn(GameManager.prototype, 'getMoveSequences')
      .mockImplementation(() => undefined);

    const result = socketManager.getMoveSequences('user-1');

    expect(result).toBeUndefined();

    spy.mockRestore();
  });
});
