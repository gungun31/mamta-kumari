import { createSlice } from "@reduxjs/toolkit";

const orderSlice = createSlice({
    name: "orders",
    initialState: localStorage.getItem("orders") ? JSON.parse(localStorage.getItem("orders")) : [],
    reducers: {
        addOrder: (state, action) => {
            state.push(action.payload);
            localStorage.setItem("orders", JSON.stringify(state));
        }
    }
});

export const { addOrder } = orderSlice.actions;
export default orderSlice.reducer;