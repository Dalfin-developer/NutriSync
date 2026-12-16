import React, { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import {
    FaHeart,
    FaRegHeart,
    FaFire,
    FaClock,
    FaStar,
    FaUtensils,
    FaCheck,
    FaArrowRight
} from "react-icons/fa";

import {
    getAllRecipes,
    removeFavourite,
    addToPlan
} from "../redux/slices/recipeSlice";


function Favourites() {

    const dispatch = useDispatch();


    // Get data from Redux
    const {
        recipes,
        favourites,
        todayPlan,
        loading
    } = useSelector(state => state.recipe);


    // Fetch recipes if they are not already available
    useEffect(() => {

        if (recipes.length === 0) {
            dispatch(getAllRecipes());
        }

    }, [dispatch, recipes.length]);


    // Get only favourite recipes
    const favouriteRecipes = useMemo(() => {

        return recipes.filter(recipe =>
            favourites.includes(recipe.id)
        );

    }, [recipes, favourites]);


    return (

        <div className="min-h-screen bg-orange-50">

            {/* PAGE HEADER */}
            <section className="max-w-7xl mx-auto px-5 pt-12 pb-8">

                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">

                    <div>

                        <span className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-xs font-bold tracking-widest">

                            <FaHeart />
                            MY FAVOURITES

                        </span>


                        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-5">

                            Your Favourite
                            <span className="text-orange-500">
                                {" "}Meals
                            </span>

                        </h1>


                        <p className="text-gray-600 mt-3 leading-7 max-w-xl">

                            Keep your favourite recipes in one place
                            and add them to today's meal plan anytime.

                        </p>

                    </div>


                    {/* Favourite Count */}
                    <div className="bg-white border border-orange-100 shadow-sm rounded-2xl p-5 flex items-center gap-4">

                        <div className="w-14 h-14 bg-orange-100 text-orange-500 rounded-xl flex items-center justify-center text-2xl">

                            <FaHeart />

                        </div>


                        <div>

                            <p className="text-sm text-gray-500">
                                Favourite Meals
                            </p>

                            <h2 className="text-2xl font-bold text-gray-900">
                                {favouriteRecipes.length}
                            </h2>

                        </div>

                    </div>

                </div>

            </section>


            {/* LOADING */}
            {loading && (

                <div className="flex flex-col items-center justify-center py-24">

                    <div className="w-12 h-12 border-4 border-orange-200 border-t-orange-500 rounded-full animate-spin">
                    </div>

                    <p className="text-gray-500 mt-5">
                        Loading your favourites...
                    </p>

                </div>

            )}


            {/* FAVOURITE RECIPES */}
            {!loading && favouriteRecipes.length > 0 && (

                <section className="max-w-7xl mx-auto px-5 pb-20">

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">

                        {favouriteRecipes.map(recipe => {

                            const isAdded = todayPlan.some(
                                meal => meal.id === recipe.id
                            );


                            const totalTime =
                                (recipe.prepTimeMinutes || 0) +
                                (recipe.cookTimeMinutes || 0);


                            return (

                                <div
                                    key={recipe.id}
                                    className="group bg-white rounded-2xl overflow-hidden border border-orange-100 shadow-sm hover:shadow-xl hover:shadow-orange-100 hover:-translate-y-1 transition duration-300"
                                >

                                    {/* IMAGE */}
                                    <div className="relative h-56 overflow-hidden bg-orange-100">

                                        <img
                                            src={recipe.image}
                                            alt={recipe.name}
                                            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                                        />


                                        {/* Favourite Button */}
                                        <button
                                            onClick={() =>
                                                dispatch(
                                                    removeFavourite(recipe.id)
                                                )
                                            }
                                            className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full flex items-center justify-center text-orange-500 shadow-md hover:bg-orange-500 hover:text-white transition duration-300"
                                            title="Remove from favourites"
                                        >

                                            <FaHeart />

                                        </button>


                                        {/* Cuisine */}
                                        <span className="absolute bottom-3 left-3 bg-white/95 text-orange-600 text-xs font-bold px-3 py-1.5 rounded-full">

                                            {recipe.cuisine}

                                        </span>

                                    </div>


                                    {/* CONTENT */}
                                    <div className="p-5">

                                        {/* Rating */}
                                        <div className="flex items-center justify-between mb-3">

                                            <div className="flex items-center gap-1 text-yellow-500 text-sm">

                                                <FaStar />

                                                <span className="text-gray-700 font-semibold">
                                                    {recipe.rating}
                                                </span>

                                            </div>


                                            <span className="text-xs text-gray-500">
                                                {recipe.difficulty}
                                            </span>

                                        </div>


                                        {/* Name */}
                                        <h3 className="text-lg font-bold text-gray-900 leading-6 line-clamp-2">

                                            {recipe.name}

                                        </h3>


                                        {/* Meal Type */}
                                        <p className="text-xs text-gray-500 mt-2">

                                            {recipe.mealType?.join(" • ")}

                                        </p>


                                        {/* Info */}
                                        <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100">

                                            <div className="flex items-center gap-2 text-gray-500 text-xs">

                                                <FaClock className="text-orange-500" />

                                                {totalTime} min

                                            </div>


                                            <div className="flex items-center gap-2 text-gray-500 text-xs">

                                                <FaFire className="text-orange-500" />

                                                {recipe.caloriesPerServing} kcal

                                            </div>

                                        </div>


                                        {/* ADD TO PLAN */}
                                        <button
                                            disabled={isAdded}
                                            onClick={() =>
                                                dispatch(
                                                    addToPlan(recipe)
                                                )
                                            }
                                            className={`w-full mt-5 py-3 rounded-xl flex items-center justify-center gap-2 font-semibold text-sm transition duration-300 ${
                                                isAdded
                                                    ? "bg-green-100 text-green-700 cursor-not-allowed"
                                                    : "bg-orange-500 hover:bg-orange-600 text-white shadow-md shadow-orange-100"
                                            }`}
                                        >

                                            {isAdded ? (

                                                <>
                                                    <FaCheck />
                                                    Already in Today's Plan
                                                </>

                                            ) : (

                                                <>
                                                    <FaUtensils />
                                                    Add to Today's Plan
                                                </>

                                            )}

                                        </button>

                                    </div>

                                </div>

                            );

                        })}

                    </div>

                </section>

            )}


            {/* EMPTY STATE */}
            {!loading && favouriteRecipes.length === 0 && (

                <section className="max-w-xl mx-auto px-5 py-16">

                    <div className="bg-white border border-orange-100 rounded-3xl shadow-sm text-center px-7 py-12">

                        <div className="w-20 h-20 mx-auto bg-orange-100 text-orange-500 rounded-full flex items-center justify-center text-3xl">

                            <FaRegHeart />

                        </div>


                        <h2 className="text-2xl font-bold text-gray-900 mt-6">

                            No Favourite Meals Yet

                        </h2>


                        <p className="text-gray-500 mt-3 leading-7">

                            Explore the recipes and tap the heart
                            icon to save your favourite meals.

                        </p>


                        <Link
                            to="/meal-planner"
                            className="inline-flex items-center gap-2 mt-7 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-semibold shadow-md shadow-orange-100 transition"
                        >

                            Explore Meals

                            <FaArrowRight />

                        </Link>

                    </div>

                </section>

            )}

        </div>

    );
}

export default Favourites;