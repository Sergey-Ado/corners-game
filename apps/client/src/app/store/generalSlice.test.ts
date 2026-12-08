import { describe, expect, it } from 'vitest';
import generalReducer, {
  initialState,
  changeShowSettings,
  changeUserdata,
  changeIsOwnMove,
  changeOwnColor,
  changeCurrentMove,
} from './generalSlice';
import { CheckerColor } from '@repo/shared/game';

describe('generalSlice', () => {
  it('should switches isShowSettings to true and to false', () => {
    let action = changeShowSettings(true);
    let state = generalReducer(initialState, action);
    expect(state.isShowSettings).toBeTruthy();

    action = changeShowSettings(false);
    state = generalReducer(initialState, action);
    expect(state.isShowSettings).toBeFalsy();
  });

  it('should switcher userdata', () => {
    const userdata = { id: 'id', username: 'username' };
    const action = changeUserdata(userdata);
    const state = generalReducer(initialState, action);
    expect(state.userdata).toEqual(userdata);
  });

  it('should switcher isOwnMove', () => {
    const userdata = { id: 'id', username: 'username' };
    const action1 = changeUserdata(userdata);
    const action2 = changeIsOwnMove('id');

    const state1 = generalReducer(initialState, action1);
    const state2 = generalReducer(state1, action2);

    expect(state2.game.isOwnMove).toBeTruthy();
  });

  it('should switcher color', () => {
    const color: CheckerColor = 'white';
    const action = changeOwnColor(color);
    const state = generalReducer(initialState, action);
    expect(state.game.ownColor).toBe('white');
  });

  it('should switcher currentMove', () => {
    const action = changeCurrentMove(1);
    const state = generalReducer(initialState, action);
    expect(state.game.currentMove).toBe(1);
  });
});
