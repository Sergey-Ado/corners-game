import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import useCellAlerts from './useCellAlerts';
import { GameConstants } from '@/types/game.types';

const mockCallback = vi.fn();

describe('useCellAlerts', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should set cell alert to true by row and col', () => {
    const { result } = renderHook(() => useCellAlerts());

    const row = 2;
    const col = 3;

    expect(result.current[row][col].isAlert).toBeFalsy();

    act(() => {
      result.current[row][col].callAlert(() => {});
    });

    expect(result.current[row][col].isAlert).toBeTruthy();
  });

  it('should set cell alert to false after GameConstants.ALERT_DELAY', () => {
    const { result } = renderHook(() => useCellAlerts());

    const row = 2;
    const col = 3;

    act(() => {
      result.current[row][col].callAlert(() => {});
    });

    expect(result.current[row][col].isAlert).toBeTruthy();

    act(() => {
      vi.advanceTimersByTime(GameConstants.ALERT_DELAY);
    });

    expect(result.current[row][col].isAlert).toBeFalsy();
  });

  it('should call callback after GameConstants.ALERT_DELAY', () => {
    const { result } = renderHook(() => useCellAlerts());

    const row = 2;
    const col = 3;

    act(() => {
      result.current[row][col].callAlert(mockCallback);
      vi.advanceTimersByTime(GameConstants.ALERT_DELAY);
    });

    expect(mockCallback).toHaveBeenCalledOnce();
  });
});
