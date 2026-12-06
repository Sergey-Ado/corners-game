import { describe, expect, it } from 'vitest';
import useCheckerSelects from './useCheckerSelects';
import { act, renderHook } from '@testing-library/react';

describe('useCheckerSelects', () => {
  it('should replace isSelect of checker by index', () => {
    const { result } = renderHook(() => useCheckerSelects());
    const index = 1;

    expect(result.current[index].isSelect).toBeFalsy();

    act(() => {
      result.current[index].setIsSelect(true);
    });

    expect(result.current[index].isSelect).toBeTruthy();
  });
});
