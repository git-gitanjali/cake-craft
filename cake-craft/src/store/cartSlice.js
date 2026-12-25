import { createSlice } from "@reduxjs/toolkit";

// Page refresh hone par bhi cart items safe rakhne ke liye
const loadCartFromStorage = () => {
    try {
        const saved = localStorage.getItem("crumb_craft_cart");
        return saved ? JSON.parse(saved) : [];
    } catch {
        return [];
    }
};

const initialState = {
    items: loadCartFromStorage(),
};

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const newItem = action.payload; 
            // Same cake + same weight + same flavor + same message ho toh quantity badhayein
            const existingIndex = state.items.findIndex(
                (item) =>
                    item.id === newItem.id &&
                    item.weight === newItem.weight &&
                    item.flavor === newItem.flavor &&
                    item.message === newItem.message
            );

            if (existingIndex >= 0) {
                state.items[existingIndex].quantity += 1;
            } else {
                state.items.push({ ...newItem, quantity: 1 });
            }
            localStorage.setItem("crumb_craft_cart", JSON.stringify(state.items));
        },

        updateQuantity: (state, action) => {
            const { index, delta } = action.payload;
            const item = state.items[index];
            if (item) {
                item.quantity += delta;
                if (item.quantity <= 0) {
                    state.items.splice(index, 1);
                }
            }
            localStorage.setItem("crumb_craft_cart", JSON.stringify(state.items));
        },

        removeFromCart: (state, action) => {
            state.items.splice(action.payload, 1);
            localStorage.setItem("crumb_craft_cart", JSON.stringify(state.items));
        },

        clearCart: (state) => {
            state.items = [];
            localStorage.removeItem("crumb_craft_cart");
        },
    },
});

export const { addToCart, updateQuantity, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
