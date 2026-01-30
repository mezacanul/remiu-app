import { createSlice } from '@reduxjs/toolkit';

const consumoSlice = createSlice({
  name: 'consumo',
  initialState: [],
  reducers: {
    addConsumo: (state, action) => {
      state.push(action.payload);
    },
  },
});

export const { addConsumo } = consumoSlice.actions;
export default consumoSlice.reducer;
