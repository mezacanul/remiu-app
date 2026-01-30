import { createSlice } from '@reduxjs/toolkit';

const productosSlice = createSlice({
  name: 'productos',
  initialState: [],
  reducers: {
    addProducto: (state, action) => {
      state.push(action.payload);
    },
  },
});

export const { addProducto } = productosSlice.actions;
export default productosSlice.reducer;
