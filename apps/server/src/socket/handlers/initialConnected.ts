import { TypedServerIo, TypedSocket } from '../../types/types.ts';
import getSocketMiddleware from '../middlewares/socketMiddleware.ts';
import {
  sendClickStatus,
  sendEndOfAlert,
  sendGameState,
  SendMoveSequences,
  sendResetSequence,
} from './gameHandlers.ts';
import initialSocketStores from './initialSocketStores.ts';
import {
  cancelJoining,
  createRoom,
  okJoining,
  removeRoom,
  sendLobbyState,
  waitJoining,
} from './lobbyHandlers.ts';
import { sendStatus } from './sessionHandlers.ts';

const initialConnected = (io: TypedServerIo) => {
  return (socket: TypedSocket): void => {
    const { userId } = socket.data;

    const middleware = getSocketMiddleware(userId);
    socket.use(middleware);

    const { socketIdsMap, socketManager } = initialSocketStores();

    const socketIds = socketIdsMap.get(userId);

    if (socketIds) {
      socketIds.add(socket.id);
      socketIdsMap.set(userId, socketIds);
    } else {
      socketIdsMap.set(userId, new Set([socket.id]));
    }

    const handlerData = { io, socket, socketIdsMap, socketManager };

    socket.on('session:ask-status', sendStatus(handlerData));

    socket.on('lobby:ask-state', sendLobbyState(handlerData));
    socket.on('lobby:remove-room', removeRoom(handlerData));
    socket.on('lobby:create-room', createRoom(handlerData));
    socket.on('lobby:ask-joining', waitJoining(handlerData));
    socket.on('lobby:cancel-joining', cancelJoining(handlerData));
    socket.on('lobby:ok-joining', okJoining(handlerData));

    socket.on('game:ask-state', sendGameState(handlerData));
    socket.on('game:click-cell', sendClickStatus(handlerData));
    socket.on('game:end-of-alert', sendEndOfAlert(handlerData));
    socket.on('game:ask-reset-sequence', sendResetSequence(handlerData));
    socket.on('game:ask-move-sequence', SendMoveSequences(handlerData));
  };
};

export default initialConnected;
