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
