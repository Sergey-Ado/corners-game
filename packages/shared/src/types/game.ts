import { Player } from './user.ts';

export interface GameData {
  owner: Player;
  guest: Player;
}
