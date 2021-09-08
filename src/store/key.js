import { createSlice } from '@reduxjs/toolkit';

const initialKeyState = {
  key: '',
};

const keySlice = createSlice({
  name: 'key',
  initialState: initialKeyState,
  reducers: {
    access(state, action) {
      state.key = action.payload.key;
    },
  },
});

export const keyActions = keySlice.actions;

export default keySlice.reducer;
