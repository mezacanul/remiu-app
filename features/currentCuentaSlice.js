import { createSlice } from '@reduxjs/toolkit';

const currentCuentaSlice = createSlice({
  name: 'currentCuenta',
  initialState: null,
  reducers: {
    setCurrentCuenta: (_, action) => {
      return action.payload;
    },
    clearCurrentCuenta: () => {
      return null;
    },
  },
});

export const { setCurrentCuenta, clearCurrentCuenta } =
  currentCuentaSlice.actions;
export default currentCuentaSlice.reducer;
