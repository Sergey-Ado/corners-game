import { createSlice } from '@reduxjs/toolkit';
import { CheckerColor } from '@repo/shared/game';
import { UserOutput } from '@repo/shared/user';

export const initialState = {
  isShowSettings: false,
  userdata: {
    id: '',
    username: '',
  },
  game: {
    isOwnMove: true,
    ownColor: 'light',
    currentMove: 0,
  },
};

const generalSlice = createSlice({
  name: 'general',
  initialState,
  reducers: {
    changeShowSettings(state, action: { payload: boolean; type: string }) {
      state.isShowSettings = action.payload;
    },
    changeUserdata(state, action: { payload: UserOutput; type: string }) {
      state.userdata = action.payload;
    },
    changeIsOwnMove(state, action: { payload: string }) {
      state.game.isOwnMove = action.payload === state.userdata.id;
    },
    changeOwnColor(state, action: { payload: CheckerColor }) {
      state.game.ownColor = action.payload;
    },
    changeCurrentMove(state, action: { payload: number }) {
      state.game.currentMove = action.payload;
    },
  },
});

export const {
  changeShowSettings,
  changeUserdata,
  changeIsOwnMove,
  changeOwnColor,
  changeCurrentMove,
} = generalSlice.actions;
export default generalSlice.reducer;
