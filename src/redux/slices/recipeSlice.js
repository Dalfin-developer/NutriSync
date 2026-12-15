
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// Fetch all recipes
export const getAllRecipes = createAsyncThunk(
    "recipes/getAllRecipes",
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.get(
                "https://dummyjson.com/recipes?limit=0"
            );

            return response.data.recipes;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || error.message
            );
        }
    }
);

// Initial state
const initialState = {
    loading: false,
    recipes: [],
    todayPlan: [],
    favourites: [],
    error: null
};

// Recipe slice
const recipeSlice = createSlice({
    name: "recipe",
    initialState,

    reducers: {

        // Add meal to today's plan
        addToPlan: (state, action) => {
            const exists = state.todayPlan.some(
                recipe => recipe.id === action.payload.id
            );

            if (!exists) {
                state.todayPlan.push(action.payload);
            }
        },

        // Remove meal from today's plan
        removeFromPlan: (state, action) => {
            state.todayPlan = state.todayPlan.filter(
                recipe => recipe.id !== action.payload
            );
        },

        // Add or remove favourite
        toggleFavourite: (state, action) => {
            const id = action.payload;

            if (state.favourites.includes(id)) {
                state.favourites = state.favourites.filter(
                    favId => favId !== id
                );
            } else {
                state.favourites.push(id);
            }
        }
    },

    extraReducers: (builder) => {

        builder.addCase(getAllRecipes.pending, (state) => {
            state.loading = true;
            state.error = null;
        });

        builder.addCase(getAllRecipes.fulfilled, (state, action) => {
            state.loading = false;
            state.recipes = action.payload;
        });

        builder.addCase(getAllRecipes.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload || action.error.message;
        });
    }
});

export const {
    addToPlan,
    removeFromPlan,
    toggleFavourite
} = recipeSlice.actions;

export default recipeSlice.reducer;

