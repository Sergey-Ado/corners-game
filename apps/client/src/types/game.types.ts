export const GameConstants = {
  ROW_COUNT: 8,
  COL_COUNT: 8,
  CHECKER_COUNT: 24,
};

export interface ChainLink {
  row: number;
  col: number;
}

export type StepType = 'shift' | 'jump' | 'unknown';
