import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";
import couponReducer from "./couponSlice";
import orderReducer from "./OrderSlice";
import authReducer from "./authSlice";

const store = configureStore({
    reducer: {
        cart: cartReducer,
        coupon: couponReducer,
        orders: orderReducer,
        auth: authReducer
    }
});

export default store;