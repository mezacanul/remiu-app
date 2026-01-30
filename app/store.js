import { configureStore } from '@reduxjs/toolkit';
import cuentasReducer from '../features/cuentasSlice';
import currentCuentaReducer from '../features/currentCuentaSlice';
import invitadosReducer from '../features/invitadosSlice';
import productosReducer from '../features/productosSlice';
import consumoReducer from '../features/consumoSlice';

const store = configureStore({
  reducer: {
    cuentas: cuentasReducer,
    currentCuenta: currentCuentaReducer,
    invitados: invitadosReducer,
    productos: productosReducer,
    consumo: consumoReducer,
  },
});

export default store;