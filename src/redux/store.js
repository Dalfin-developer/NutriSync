
import { configureStore } from "@reduxjs/toolkit";
import recipeSliceReducer from "./slices/recipeSlice";

const nutriStore = configureStore({
    reducer: {
        recipe: recipeSliceReducer
    }
});

export default nutriStore;
