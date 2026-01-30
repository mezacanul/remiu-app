import { createSlice } from '@reduxjs/toolkit';

const cuentasSlice = createSlice({
  name: 'cuentas',
  initialState: [],
  reducers: {
    setCuentas: (state, action) => {
      return action.payload;
    },
    addCuenta: (state, action) => {
      state.push(action.payload);
    },
    updateCuenta: (state, action) => {
      const { id, updates } = action.payload;
      const index = state.findIndex(cuenta => cuenta.id === id);
      if (index !== -1) {
        state[index] = { ...state[index], ...updates };
      }
    },
    deleteCuenta: (state, action) => {
      const idToDelete = action.payload;
      state.filter(cuenta => cuenta.id !== idToDelete);
    },
  },
});

const { actions, reducer } = cuentasSlice;
export const { addCuenta } = actions;
export default reducer;
