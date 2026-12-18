import { createSlice } from '@reduxjs/toolkit';

export const CartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [], // Initialize items as an empty array
  },
  // Redux Toolkit deja escribir "state.algo = ..." sin romper la regla de no modificar el estado:
  // por debajo (con Immer) crea una copia nueva con el cambio.
  reducers: {
    // Recibe la planta completa: { name, image, description, cost }
    addItem: (state, action) => {
      const { name, image, cost } = action.payload;
      const existingItem = state.items.find((item) => item.name === name);

      if (existingItem) {
        // Si la planta ya está en el carrito, solo sumamos una unidad
        existingItem.quantity++;
      } else {
        // Si es nueva, la agregamos con cantidad 1
        state.items.push({ name, image, cost, quantity: 1 });
      }
    },

    // Recibe solo el nombre de la planta que se quiere quitar
    removeItem: (state, action) => {
      state.items = state.items.filter((item) => item.name !== action.payload);
    },

    // Recibe { name, quantity } con la cantidad nueva
    updateQuantity: (state, action) => {
      const { name, quantity } = action.payload;
      const itemToUpdate = state.items.find((item) => item.name === name);

      if (itemToUpdate) {
        itemToUpdate.quantity = quantity;
      }
    },
  },
});

// addItem se usa en ProductList.jsx; removeItem y updateQuantity en CartItem.jsx
export const { addItem, removeItem, updateQuantity } = CartSlice.actions;

// El reductor se usa en store.js
export default CartSlice.reducer;

// 「FerV」
