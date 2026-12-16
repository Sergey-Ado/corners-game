import { HandlerData } from '../../types/types.ts';
import getSender from '../../utils/sender.ts';

export function sendGameState(handlerData: HandlerData) {
  const { socket, socketManager } = handlerData;

  return (): void => {
    const { userId } = socket.data;

    const response = socketManager.getGameState(userId);

    if (!response) return;

    const { gameState } = response;

    const sender = getSender(handlerData);

    sender([userId], 'game:send-state', { gameState });
  };
}

export function sendClickStatus(handlerData: HandlerData) {
  const { socket, socketManager } = handlerData;

  return ({ row, col }: { row: number; col: number }): void => {
    const { userId } = socket.data;

    const response = socketManager.getClickStatus(userId, row, col);

    if (!response) return;

    const { clickStatus } = response;

    const sender = getSender(handlerData);

    sender([userId], 'game:send-click-status', { clickStatus });
  };
}

export function sendEndOfAlert(handleData: HandlerData) {
  const { socket, socketManager } = handleData;

  return (): void => {
    const { userId } = socket.data;

    socketManager.endOfAlert(userId);
  };
}

export function sendResetSequence(handleData: HandlerData) {
  const { socket, socketManager } = handleData;

  return (): void => {
    const { userId } = socket.data;

    const response = socketManager.getResetSequence(userId);

    if (!response) return;

    const { resetSequence } = response;

    const sender = getSender(handleData);

    sender([userId], 'game:send-reset-sequence', { sequence: resetSequence });
  };
}

export function SendMoveSequences(handleData: HandlerData) {
  const { socket, socketManager } = handleData;

  return (): void => {
    const { userId } = socket.data;

    const response = socketManager.getMoveSequences(userId);

    if (!response) return;

    const sender = getSender(handleData);

    if ('message' in response && response['message'])
      sender([userId], 'error', { message: response.message });
    else {
      const { moveSequences } = response;

      for (const moveSequence of moveSequences) {
        const { userId, checker, sequence } = moveSequence;
        sender([userId], 'game:send-move-sequence', { checker, sequence });
      }
    }
  };
}
