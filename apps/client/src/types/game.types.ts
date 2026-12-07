export const GameConstants = {
  ROW_COUNT: 8,
  COL_COUNT: 8,
  CHECKER_COUNT: 24,
  ALERT_DELAY: 300,
};

export interface ChainLink {
  row: number;
  col: number;
}

export type StepType = 'shift' | 'jump' | 'unknown';
