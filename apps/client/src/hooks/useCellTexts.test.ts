import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import useCellTexts from './useCellTexts';

describe('useCellTexts', () => {
  it('should replace cell text by row and col', () => {
    const { result } = renderHook(() => useCellTexts());

    const row = 2;
    const col = 3;

    expect(result.current[row][col].text).toBe('');

    act(() => {
      result.current[row][col].setText('1');
    });

    expect(result.current[row][col].text).toBe('1');
  });
});
