import { Player } from './user.ts';

export interface GameInputData {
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

export const GameConstants = {
  ROW_COUNT: 8,
  COL_COUNT: 8,
  CHECKER_COUNT: 24,
  ALERT_DELAY: 300,
};

export interface GameState {
  currentPlayer: Player;
  currentMove: number;
  checkers: Checker[];
  playerColor: CheckerColor;
}

export interface SequenceMember {
  row: number;
  col: number;
}

export interface ClickStatus {
  row: number;
  col: number;
  status:
    | 'select-checker'
    | 'unselect-checker'
    | 'select-cell'
    | 'unselect-cell'
    | 'alert';
  text: string;
}
