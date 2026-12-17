'use client';

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { cartTypes, itemTypes } from '@/clientTypes/itemTypes';

const initialState: cartTypes = {
  cart: {},
  amount: 0,
  count: 0,
  ids: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addCart: (state, action: PayloadAction<itemTypes>) => {
      const { prod_id } = action.payload;

      if (prod_id) {
        state.cart = {
          ...state.cart,
          [prod_id]: action.payload,
        };

        const obj = Object.values(state.cart);
        state.amount = obj.reduce((a, b) => a + Number(b.amount), 0);
        state.count = obj.length;
        state.ids = obj.map((v) => v.prod_id);
      }
    },

    removeCart: (state, action: PayloadAction<{ prod_id: string }>) => {
      delete state.cart[action.payload.prod_id];

      state.amount = Object.values(state.cart).reduce((a, b) => a + Number(b.amount), 0);

      state.count = Object.values(state.cart).length;
      state.ids = Object.values(state.cart).map((v) => v.prod_id);
    },

    updateQty: (
      state,
      action: PayloadAction<{ prod_id: string; qty: number }>,
    ) => {
      const { prod_id, qty } = action.payload;

      if (state.cart[prod_id]) {

        state.cart[prod_id].qty = qty;
        state.cart[prod_id].amount = String(
          Number(state.cart[prod_id].unit_price) * qty,
        );

        state.amount = Object.values(state.cart).reduce((a, b) => a + Number(b.amount), 0);
        state.count = Object.values(state.cart).length;
      }
    },

    updateColour: (
      state,
      action: PayloadAction<{ prod_id: string; colour: string }>,
    ) => {
      const { prod_id, colour } = action.payload;
      if (state.cart[prod_id]) {
        state.cart[prod_id].colour = colour;
      }
    },

    updateSize: (
      state,
      action: PayloadAction<{ prod_id: string; size: string }>,
    ) => {
      const { prod_id, size } = action.payload;

      if (state.cart[prod_id]) {
        state.cart[prod_id].size = size;
      }
    },

    clearCart: (state) => {
      state.cart = {};
      state.amount = 0
      state.count = 0
    },
  },
});

export const {
  addCart,
  removeCart,
  updateQty,
  clearCart,
  updateSize,
  updateColour,
} = cartSlice.actions;

export default cartSlice.reducer;
