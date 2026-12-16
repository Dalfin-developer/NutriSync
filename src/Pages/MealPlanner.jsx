
import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
    getAllRecipes,
    addToPlan,
    toggleFavourite
} from "../redux/slices/recipeSlice";

import {
    FaSearch,
    FaHeart,
    FaRegHeart,
    FaClock,
    FaFire,
    FaStar,
    FaUtensils,
    FaCheck,
    FaRedo
} from "react-icons/fa";

import { Link } from "react-router-dom";


// Check whether a recipe is vegetarian
const isVegetarian = (recipe) => {

    if (recipe.tags?.some(
        tag => tag.toLowerCase() === "vegetarian"
    )) {
        return true;
    }

    const nonVegWords = [
        "chicken", "beef", "pork", "fish",
        "shrimp", "prawn", "bacon", "ham",
        "turkey", "lamb", "mutton", "sausage",
        "salami", "pepperoni", "crab", "lobster",
        "oyster", "mussel", "clam", "squid",
        "octopus", "anchovy", "duck", "veal",
        "goat", "gelatin", "meat"
    ];

    const ingredients = [
        ...(recipe.ingredients || []),
        ...(recipe.tags || [])
    ].join(" ").toLowerCase();

    return !nonVegWords.some(word =>
        new RegExp(`\\b${word}\\b`, "i").test(ingredients)
    );
};


function MealPlanner() {

    const dispatch = useDispatch();

    const {
        recipes,
        loading,
        error,
        todayPlan,
        favourites
    } = useSelector(state => state.recipe);


    // Local states
    const [search, setSearch] = useState("");
    const [activeMeal, setActiveMeal] = useState("All Meals");
    const [foodType, setFoodType] = useState("all");


    // Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const recipesPerPage = 8;


    // Fetch recipes when page loads
    useEffect(() => {
        dispatch(getAllRecipes());
    }, [dispatch]);


    // Meal categories
    const categories = [
        "All Meals",
        "Breakfast",
        "Lunch",
        "Dinner"
    ];


    // Search and filter recipes
    const filteredRecipes = useMemo(() => {

        return recipes.filter(recipe => {

            // Search filter
            const searchText = [
                recipe.name,
                recipe.cuisine,
                ...(recipe.ingredients || []),
                ...(recipe.tags || [])
            ].join(" ").toLowerCase();

            const matchesSearch =
                searchText.includes(search.toLowerCase());


            // Meal category filter
            const matchesMeal =
                activeMeal === "All Meals" ||
                recipe.mealType?.some(
                    meal => meal.toLowerCase() === activeMeal.toLowerCase()
                );


            // Vegetarian filter
            const vegetarian = isVegetarian(recipe);

            const matchesFoodType =
                foodType === "all" ||
                (foodType === "vegetarian" && vegetarian) ||
                (foodType === "non-vegetarian" && !vegetarian);


            return matchesSearch && matchesMeal && matchesFoodType;

        });

    }, [recipes, search, activeMeal, foodType]);


    // Reset page when search or filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [search, activeMeal, foodType]);


    // Pagination calculations
    const totalPages = Math.ceil(
        filteredRecipes.length / recipesPerPage
    );

    const lastIndex = currentPage * recipesPerPage;
    const firstIndex = lastIndex - recipesPerPage;

    const currentRecipes = filteredRecipes.slice(
        firstIndex,
        lastIndex
    );


    return (

        <div className="min-h-screen bg-orange-50">

            {/* PAGE HEADER */}
            <section className="max-w-7xl mx-auto px-5 pt-12 pb-8">

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

                    <div>

                        <span className="inline-block bg-orange-100 text-orange-700 text-xs font-bold tracking-widest px-4 py-2 rounded-full">

                            <FaUtensils className="inline mr-2" />

                            EXPLORE RECIPES

                        </span>


                        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mt-5">

                            Find Your Perfect

                            <span className="text-orange-500">
                                {" "}Meal
                            </span>

                        </h1>


                        <p className="text-gray-600 mt-3 leading-7">

                            Discover delicious recipes and plan your
                            everyday meals with ease.

                        </p>

                    </div>


                    <div>

                        {/* PLAN COUNT */}
                        <div className="bg-white border border-orange-100 shadow-sm rounded-2xl p-5 flex items-center gap-4">

                            <div className="w-14 h-14 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center text-2xl">

                                <FaUtensils />

                            </div>


                            <div>

                                <p className="text-sm text-gray-500">
                                    Today's Planned Meals
                                </p>

                                <h2 className="text-2xl font-bold text-gray-900">
                                    {todayPlan.length} Meals
                                </h2>

                            </div>

                        </div>


                        {/* VIEW TODAY'S PLAN */}
                        <Link
                            to="/today-plan"
                            className="inline-flex items-center mt-3 ms-7 gap-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-xl font-semibold transition"
                        >

                            <FaUtensils />

                            View Today's Plan

                        </Link>

                    </div>

                </div>

            </section>


            {/* SEARCH AND FILTER */}
            <section className="max-w-7xl mx-auto px-5">

                <div className="bg-white rounded-2xl p-5 border border-orange-100 shadow-sm">

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                        {/* Search */}
                        <div className="md:col-span-2 relative">

                            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search meals, ingredients or cuisine..."
                                className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-orange-50 border border-orange-100 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition text-gray-700"
                            />

                        </div>


                        {/* Food Filter */}
                        <div>

                            <select
                                value={foodType}
                                onChange={(e) => setFoodType(e.target.value)}
                                className="w-full px-4 py-3.5 rounded-xl bg-orange-50 border border-orange-100 outline-none focus:border-orange-400 text-gray-700 cursor-pointer"
                            >

                                <option value="all">
                                    All Food Types
                                </option>

                                <option value="vegetarian">
                                    Vegetarian
                                </option>

                                <option value="non-vegetarian">
                                    Non-Vegetarian
                                </option>

                            </select>

                        </div>

                    </div>

                </div>

            </section>


            {/* MEAL CATEGORY FILTER */}
            <section className="max-w-7xl mx-auto px-5 mt-9">

                <div className="flex flex-wrap gap-3">

                    {categories.map((category) => (

                        <button
                            key={category}
                            onClick={() => setActiveMeal(category)}
                            className={`px-6 py-3 rounded-full text-sm font-semibold transition duration-300 ${
                                activeMeal === category
                                    ? "bg-orange-500 text-white shadow-lg shadow-orange-200"
                                    : "bg-white text-gray-600 border border-orange-100 hover:bg-orange-100 hover:text-orange-600"
                            }`}
                        >

                            {category === "Breakfast" && "🍳 "}
                            {category === "Lunch" && "🍛 "}
                            {category === "Dinner" && "🍽️ "}

                            {category}

                        </button>

                    ))}

                </div>

            </section>


            {/* RECIPE COUNT */}
            <section className="max-w-7xl mx-auto px-5 mt-10">

                <div className="flex items-center justify-between flex-wrap gap-3">

                    <div>

                        <h2 className="text-2xl font-bold text-gray-900">

                            {activeMeal === "All Meals"
                                ? "Explore All Recipes"
                                : `${activeMeal} Recipes`}

                        </h2>

                        <p className="text-gray-500 text-sm mt-1">

                            {filteredRecipes.length} recipes found

                        </p>

                    </div>

                </div>

            </section>


            {/* LOADING */}
            {loading && (

                <div className="flex flex-col items-center justify-center py-24">

                    <div className="w-12 h-12 border-4 border-orange-200 border-t-orange-500 rounded-full animate-spin">
                    </div>

                    <p className="mt-5 text-gray-600 font-medium">

                        Loading delicious recipes...

                    </p>

                </div>

            )}


            {/* ERROR */}
            {!loading && error && (

                <div className="max-w-xl mx-auto px-5 py-16 text-center">

                    <p className="text-red-500 font-semibold mb-4">

                        {error}

                    </p>

                    <button
                        onClick={() => dispatch(getAllRecipes())}
                        className="bg-orange-500 text-white px-6 py-3 rounded-xl flex items-center gap-2 mx-auto hover:bg-orange-600 transition"
                    >

                        <FaRedo />

                        Try Again

                    </button>

                </div>

            )}


            {/* RECIPE CARDS */}
            {!loading && !error && (

                <section className="max-w-7xl mx-auto px-5 py-8 pb-20">

                    {filteredRecipes.length > 0 ? (

                        <>
                            {/* RECIPE GRID */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">

                                {currentRecipes.map((recipe) => {

                                    const isAdded = todayPlan.some(
                                        item => item.id === recipe.id
                                    );

                                    const isFav = favourites.includes(recipe.id);

                                    const vegetarian = isVegetarian(recipe);

                                    const totalTime =
                                        (recipe.prepTimeMinutes || 0) +
                                        (recipe.cookTimeMinutes || 0);


                                    return (

                                        <div
                                            key={recipe.id}
                                            className="group bg-white rounded-2xl overflow-hidden border border-orange-100 shadow-sm hover:shadow-xl hover:shadow-orange-100 hover:-translate-y-1 transition duration-300"
                                        >

                                            {/* IMAGE */}
                                            <div className="relative h-52 overflow-hidden bg-orange-100">

                                                <img
                                                    src={recipe.image}
                                                    alt={recipe.name}
                                                    loading="lazy"
                                                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                                                />


                                                {/* Favourite */}
                                                <button
                                                    onClick={() => dispatch(
                                                        toggleFavourite(recipe.id)
                                                    )}
                                                    aria-label={
                                                        isFav
                                                            ? "Remove from favourites"
                                                            : "Add to favourites"
                                                    }
                                                    className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md text-xl text-orange-500 hover:scale-110 transition"
                                                >

                                                    {isFav
                                                        ? <FaHeart />
                                                        : <FaRegHeart />}

                                                </button>


                                                {/* Food Type */}
                                                <span className={`absolute bottom-3 left-3 px-3 py-1.5 rounded-full text-xs font-bold ${
                                                    vegetarian
                                                        ? "bg-green-100 text-green-700"
                                                        : "bg-red-100 text-red-600"
                                                }`}>

                                                    {vegetarian
                                                        ? "🥬 Vegetarian"
                                                        : "🍗 Non-Vegetarian"}

                                                </span>

                                            </div>


                                            {/* CARD CONTENT */}
                                            <div className="p-5">

                                                {/* Cuisine */}
                                                <div className="flex items-center justify-between gap-2 mb-3">

                                                    <span className="text-xs font-semibold text-orange-600 bg-orange-50 px-3 py-1.5 rounded-full">

                                                        {recipe.cuisine}

                                                    </span>

                                                    <div className="flex items-center gap-1 text-yellow-500 text-sm">

                                                        <FaStar />

                                                        <span className="text-gray-700 font-semibold">
                                                            {recipe.rating}
                                                        </span>

                                                    </div>

                                                </div>


                                                {/* Title */}
                                                <h3 className="text-lg font-bold text-gray-900 leading-6 line-clamp-2 min-h-12">

                                                    {recipe.name}

                                                </h3>


                                                {/* Meal Types */}
                                                <p className="text-xs text-gray-500 mt-2">

                                                    {recipe.mealType?.join(" • ")}

                                                </p>


                                                {/* Recipe Details */}
                                                <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100">

                                                    <div className="flex items-center gap-1.5 text-gray-500 text-xs">

                                                        <FaClock className="text-orange-500" />

                                                        {totalTime} min

                                                    </div>

                                                    <div className="flex items-center gap-1.5 text-gray-500 text-xs">

                                                        <FaFire className="text-orange-500" />

                                                        {recipe.caloriesPerServing} kcal

                                                    </div>

                                                </div>


                                                {/* ADD TO PLAN */}
                                                <button
                                                    disabled={isAdded}
                                                    onClick={() => dispatch(
                                                        addToPlan(recipe)
                                                    )}
                                                    className={`w-full mt-5 py-3 rounded-xl flex items-center justify-center gap-2 font-semibold text-sm transition duration-300 ${
                                                        isAdded
                                                            ? "bg-green-100 text-green-700 cursor-not-allowed"
                                                            : "bg-orange-500 text-white hover:bg-orange-600 shadow-md shadow-orange-100"
                                                    }`}
                                                >

                                                    {isAdded ? (

                                                        <>
                                                            <FaCheck />
                                                            Added to Today's Plan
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


                            {/* PAGINATION */}
                            {totalPages > 1 && (

                                <div className="flex flex-wrap items-center justify-center gap-2 mt-10">

                                    {/* Previous */}
                                    <button
                                        onClick={() =>
                                            setCurrentPage(prev =>
                                                Math.max(prev - 1, 1)
                                            )
                                        }
                                        disabled={currentPage === 1}
                                        className="px-4 py-2 rounded-lg border border-orange-200 bg-white text-orange-600 font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-orange-50 transition"
                                    >

                                        Previous

                                    </button>


                                    {/* Page Numbers */}
                                    {Array.from(
                                        { length: totalPages },
                                        (_, index) => index + 1
                                    ).map(page => (

                                        <button
                                            key={page}
                                            onClick={() => setCurrentPage(page)}
                                            className={`w-10 h-10 rounded-lg font-semibold transition ${
                                                currentPage === page
                                                    ? "bg-orange-500 text-white"
                                                    : "bg-white border border-orange-200 text-gray-600 hover:bg-orange-50"
                                            }`}
                                        >

                                            {page}

                                        </button>

                                    ))}


                                    {/* Next */}
                                    <button
                                        onClick={() =>
                                            setCurrentPage(prev =>
                                                Math.min(prev + 1, totalPages)
                                            )
                                        }
                                        disabled={currentPage === totalPages}
                                        className="px-4 py-2 rounded-lg border border-orange-200 bg-white text-orange-600 font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-orange-50 transition"
                                    >

                                        Next

                                    </button>

                                </div>

                            )}

                        </>

                    ) : (

                        // NO RESULTS
                        <div className="bg-white rounded-2xl border border-orange-100 py-20 px-5 text-center">

                            <div className="text-6xl mb-5">
                                🍽️
                            </div>

                            <h3 className="text-2xl font-bold text-gray-800">

                                No Recipes Found

                            </h3>

                            <p className="text-gray-500 mt-3">

                                Try changing your search or filters.

                            </p>

                            <button
                                onClick={() => {
                                    setSearch("");
                                    setActiveMeal("All Meals");
                                    setFoodType("all");
                                }}
                                className="mt-6 bg-orange-500 text-white px-6 py-3 rounded-xl hover:bg-orange-600 transition font-semibold"
                            >

                                Clear Filters

                            </button>

                        </div>

                    )}

                </section>

            )}

        </div>

    );
}

export default MealPlanner;
