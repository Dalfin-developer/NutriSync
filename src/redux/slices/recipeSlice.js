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

        // Add recipe to today's plan
        addToPlan: (state, action) => {

            const alreadyAdded = state.todayPlan.some(
                recipe => recipe.id === action.payload.id
            );

            if (!alreadyAdded) {
                state.todayPlan.push(action.payload);
            }
        },


        // Remove recipe from today's plan
        removeFromPlan: (state, action) => {

            state.todayPlan = state.todayPlan.filter(
                recipe => recipe.id !== action.payload
            );

        },


        // Add or remove favourite
        toggleFavourite: (state, action) => {

            const recipeId = action.payload;

            const alreadyFavourite =
                state.favourites.includes(recipeId);

            if (alreadyFavourite) {

                state.favourites = state.favourites.filter(
                    id => id !== recipeId
                );

            } else {

                state.favourites.push(recipeId);

            }
        },


        // Remove directly from favourites
        removeFavourite: (state, action) => {

            state.favourites = state.favourites.filter(
                id => id !== action.payload
            );

        }

    },


    extraReducers: (builder) => {

        // API loading
        builder.addCase(getAllRecipes.pending, (state) => {

            state.loading = true;
            state.error = null;

        });


        // API success
        builder.addCase(getAllRecipes.fulfilled, (state, action) => {

            state.loading = false;
            state.recipes = action.payload;
            state.error = null;

        });


        // API failed
        builder.addCase(getAllRecipes.rejected, (state, action) => {

            state.loading = false;
            state.recipes = [];
            state.error =
                action.payload || action.error.message;

        });

    }

});


export const {
    addToPlan,
    removeFromPlan,
    toggleFavourite,
    removeFavourite
} = recipeSlice.actions;


export default recipeSlice.reducer;

