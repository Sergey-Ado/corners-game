import { Player } from './user.ts';

export interface GameData {
  owner: Player;
  guest: Player;
}

export type CheckerColor = 'white' | 'black';

export interface Checker {
  id: number;
  row: number;
  col: number;
  color: CheckerColor;
}
