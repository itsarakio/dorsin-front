import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    products: [],
    quantity: 0,
    total: 0,
  },
  reducers: {
    addProduct: (state, action) => {
      state.quantity += 1;
      state.products.push(action.payload);
      state.total += action.payload.price * action.payload.quantity;
    },
    deleteProduct : (state , action) => {
      const product = state.products[action.payload.index];
      state.products.splice(action.payload.index, 1);
      state.quantity -= 1;
      state.total -= product.price;
    },
    changeQuantity: (state, action) => {
      const product = state.products[action.payload.index];

      if (action.payload.op === "inc") {
        if (product && product.quantity > 0) {
          if (product.quantity < product.avaible) {
            product.quantity += 1;
            state.total += product.price;
          }
        }
      }
      else {
        if (product && product.quantity > 0) {
          product.quantity -= 1;
          state.total -= product.price;  // Update the total if quantity decreases  
          if (product.quantity === 0) {
            // Optionally, you can remove the product from the cart if quantity is 0  
            state.products.splice(action.payload.index, 1)
            state.quantity -= 1;  // Update the quantity state  
          }
        }
      }
    },
    deleteAllProducts: (state) => {  
      state.products = [];  
      state.quantity = 0;  
      state.total = 0;  
    },  
  },
});

export const { addProduct, changeQuantity , deleteAllProducts } = cartSlice.actions;
export default cartSlice.reducer;
