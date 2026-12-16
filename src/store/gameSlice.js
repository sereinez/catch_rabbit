import {createSlice} from '@reduxjs/toolkit'

const gameSlice = createSlice({
  name: 'game',
  initialState: {score: 0},
  reducers: {
    incrementScore(state) {
      state.score += 1;
    }
  }
});

export const { incrementScore } = gameSlice.actions;
export default gameSlice.reducer;