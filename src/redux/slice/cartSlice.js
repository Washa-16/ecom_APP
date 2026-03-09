import { createSlice } from "@reduxjs/toolkit";

export const cartSlice = createSlice({
  name: " cart",
  initialState: {
    cartProducts: [],
  },
  reducers: {
    setCartProducts: (state, action) => {
      state.cartProducts = action.payload;
    },

    incrementQuantity: (state, action) => {
      const item = state.cartProducts.find(
        (product) => product.productId == action.payload,
      );
      if (item) {
        item.quantity += 1;
      }
    },
    decrementQuantity: (state, action) => {
      const item = state.cartProducts.find(
        (product) => product.productId == action.payload,
      );
      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },
  },
});

export const { setCartProducts, incrementQuantity, decrementQuantity } =
  cartSlice.actions;

export default cartSlice.reducer;
