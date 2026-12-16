import {
  MoveSequence,
  SocketErrors,
  UserStatus,
} from '@repo/shared/socketEvents';
import { LobbyManager } from './lobbyManager.ts';
import RoomManager from './roomManager.ts';
import { RoomData, RoomState } from '@repo/shared/room';
import { Player } from '@repo/shared/user';
import GameManager from './gameManager.ts';
import {
  ClickStatus,
  GameInputData,
  GameState,
  SequenceMember,
} from '@repo/shared/game';

export class SocketManager {
  private lobbyManager = new LobbyManager();
  private roomManager = new RoomManager();
  private gameManager = new GameManager();

  public getUserStatus(player: Player): UserStatus {
    const { id } = player;

    const isGame = this.gameManager.hasPlayer(id);

    if (isGame) return UserStatus.IN_GAME;

    const isLobby = this.lobbyManager.inLobby(id);

    if (!isLobby) this.lobbyManager.addPlayer(player);

    return UserStatus.IN_LOBBY;
  }

  public initial(mockRooms: RoomData[], mockGames: GameInputData[]): void {
    this.roomManager.setRooms(mockRooms);
    for (const room of mockRooms) {
      this.lobbyManager.addPlayer(room.owner);
    }

    this.gameManager.setGames(mockGames);
  }

  public getRoomState(userId: string): RoomState {
    const waitRoom = this.roomManager.getInaccessibleRoomByPlayerId(userId);
    const roomData = this.roomManager.getRoomData();
    return { roomData, waitRoom };
  }

  public removeRoom(roomId: string):
    | {
        lobbyPlayerIds: string[];
      }
    | undefined {
    if (!this.roomManager.removeRoomById(roomId)) return;

    const lobbyPlayerIds = this.lobbyManager.getPlayerIds();
    return { lobbyPlayerIds };
  }

  public createRoom(
    player: Player
  ): { room: RoomData; lobbyPlayerIds: string[] } | undefined {
    const { id: userId, username } = player;

    const lobbyPlayerIds = this.lobbyManager.getPlayerIds();

    if (!lobbyPlayerIds.includes(userId) || this.roomManager.hasRoom(userId))
      return;

    const room = this.roomManager.addRoom(userId, username);

    return { room, lobbyPlayerIds };
  }

  public waitJoining(
    roomId: string,
    guest: Player
  ): { room: RoomData; lobbyPlayerIds: string[] } | undefined {
    const room = this.roomManager.addGuest(roomId, guest);

    if (!room) return;

    const lobbyPlayerIds = this.lobbyManager.getPlayerIds();

    return { room, lobbyPlayerIds };
  }

  public cancelJoining(userId: string):
    | {
        room: RoomData;
        lobbyPlayerIds: string[];
      }
    | undefined {
    const room = this.roomManager.cancelJoining(userId);

    if (!room) return;

    const lobbyPlayerIds = this.lobbyManager.getPlayerIds();

    return { room, lobbyPlayerIds };
  }

  public okJoining(userId: string):
    | {
        roomIds: string[];
        gamePlayerIds: string[];
        lobbyPlayerIds: string[];
      }
    | undefined {
    const room = this.roomManager.getRoomByPlayerId(userId);
    if (!room || !room.guest) return;
    const roomIds = [room.id];
    this.roomManager.removeRoomById(room.id);

    const roomOfGuest = this.roomManager.getRoomByPlayerId(room.guest.id);

    if (roomOfGuest) {
      roomIds.push(roomOfGuest.id);
      this.roomManager.removeRoomById(roomOfGuest.id);
    }

    const lobbyPlayerIds = this.lobbyManager.removePlayers([
      room.owner,
      room.guest,
    ]);

    const gamePlayerIds = this.gameManager.addGame(room);

    if (!gamePlayerIds) return;

    return { roomIds, gamePlayerIds, lobbyPlayerIds };
  }

  public getGameState(userId: string): { gameState: GameState } | undefined {
    const gameState = this.gameManager.getGameState(userId);

    if (!gameState) return;

    return { gameState };
  }

  public getClickStatus(
    userId: string,
    row: number,
    col: number
  ): { clickStatus: ClickStatus } | undefined {
    const clickStatus = this.gameManager.getClickStatus(userId, row, col);

    if (!clickStatus) return;

    return { clickStatus };
  }

  public endOfAlert(userId: string): void {
    this.gameManager.endOfAlert(userId);
  }

  public getResetSequence(
    userId: string
  ): { resetSequence: SequenceMember[] } | undefined {
    const resetSequence = this.gameManager.getResetSequence(userId);

    if (!resetSequence) return;

    return { resetSequence };
  }

  public getMoveSequences(
    userId: string
  ): { moveSequences: MoveSequence[]; message?: SocketErrors } | undefined {
    const moveSequences = this.gameManager.getMoveSequences(userId);

    if (!moveSequences) return;

    return typeof moveSequences === 'string'
      ? { moveSequences: [], message: moveSequences }
      : { moveSequences };
  }
}
