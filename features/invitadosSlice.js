import { createSlice } from '@reduxjs/toolkit';

const invitadosSlice = createSlice({
  name: 'invitados',
  initialState: [],
  reducers: {
    addInvitado: (state, action) => {
      state.push(action.payload);
    },
  },
});

export const { addInvitado } = invitadosSlice.actions;
export default invitadosSlice.reducer;
