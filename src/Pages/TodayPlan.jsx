import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    FaArrowLeft,
    FaTrash,
    FaFire,
    FaUtensils,
    FaCoffee,
    FaSun,
    FaMoon
} from "react-icons/fa";
import { Link } from "react-router-dom";

import { removeFromPlan } from "../redux/slices/recipeSlice";

function TodayPlan() {

    const dispatch = useDispatch();

    const { todayPlan } = useSelector(
        state => state.recipe
    );

    // Separate meals
    const breakfast = todayPlan.filter(recipe =>
        recipe.mealType?.some(
            meal => meal.toLowerCase() === "breakfast"
        )
    );

    const lunch = todayPlan.filter(recipe =>
        recipe.mealType?.some(
            meal => meal.toLowerCase() === "lunch"
        )
    );

    const dinner = todayPlan.filter(recipe =>
        recipe.mealType?.some(
            meal => meal.toLowerCase() === "dinner"
        )
    );

    // Total calories
    const totalCalories = todayPlan.reduce(
        (total, recipe) =>
            total + (recipe.caloriesPerServing || 0),
        0
    );

    // Meal section
    const MealSection = ({
        title,
        icon,
        meals
    }) => {

        return (
            <div className="bg-white rounded-2xl border border-orange-100 shadow-sm p-6">

                <div className="flex items-center gap-3 mb-5">

                    <div className="w-11 h-11 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
                        {icon}
                    </div>

                    <div>
                        <h2 className="text-xl font-bold text-gray-900">
                            {title}
                        </h2>

                        <p className="text-sm text-gray-500">
                            {meals.length} meal{meals.length !== 1 ? "s" : ""}
                        </p>
                    </div>

                </div>

                {meals.length === 0 ? (

                    <div className="text-center py-8 text-gray-400">
                        No meals added
                    </div>

                ) : (

                    <div className="space-y-4">

                        {meals.map(recipe => (

                            <div
                                key={recipe.id}
                                className="flex flex-col sm:flex-row gap-4 border border-gray-100 rounded-xl p-4"
                            >

                                <img
                                    src={recipe.image}
                                    alt={recipe.name}
                                    className="w-full sm:w-24 h-24 object-cover rounded-xl"
                                />

                                <div className="flex-1">

                                    <h3 className="font-bold text-gray-800">
                                        {recipe.name}
                                    </h3>

                                    <p className="text-sm text-gray-500 mt-2">
                                        {recipe.cuisine}
                                    </p>

                                    <div className="flex items-center gap-2 mt-3 text-sm text-orange-600">
                                        <FaFire />
                                        {recipe.caloriesPerServing || 0} kcal
                                    </div>

                                </div>

                                <button
                                    onClick={() =>
                                        dispatch(
                                            removeFromPlan(recipe.id)
                                        )
                                    }
                                    className="self-start sm:self-center flex items-center gap-2 text-red-500 hover:text-red-600 text-sm font-semibold"
                                >
                                    <FaTrash />
                                    Remove
                                </button>

                            </div>

                        ))}

                    </div>

                )}

            </div>
        );
    };

    return (
        <div className="min-h-screen bg-orange-50">

            {/* Header */}
            <section className="max-w-7xl mx-auto px-5 pt-10 pb-8">

                <Link
                    to="/meal-planner"
                    className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 font-semibold mb-6"
                >
                    <FaArrowLeft />
                    Back to Meal Planner
                </Link>

                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">

                    <div>

                        <span className="inline-block bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-xs font-bold tracking-widest">
                            TODAY'S PLAN
                        </span>

                        <h1 className="text-4xl font-extrabold text-gray-900 mt-4">
                            Your Today's Meals
                        </h1>

                        <p className="text-gray-500 mt-2">
                            Manage your selected breakfast, lunch and dinner.
                        </p>

                    </div>

                    {/* Total Calories */}
                    <div className="bg-white border border-orange-100 rounded-2xl p-5 shadow-sm">

                        <p className="text-sm text-gray-500">
                            Total Calories
                        </p>

                        <div className="flex items-center gap-2 mt-1">

                            <FaFire className="text-orange-500" />

                            <span className="text-3xl font-extrabold text-gray-900">
                                {totalCalories}
                            </span>

                            <span className="text-gray-500">
                                kcal
                            </span>

                        </div>

                    </div>

                </div>

            </section>

            {/* Empty plan */}
            {todayPlan.length === 0 ? (

                <div className="max-w-2xl mx-auto px-5 py-16 text-center">

                    <div className="bg-white rounded-2xl p-10 border border-orange-100">

                        <div className="text-6xl mb-5">
                            🍽️
                        </div>

                        <h2 className="text-2xl font-bold text-gray-800">
                            No Meals Added Yet
                        </h2>

                        <p className="text-gray-500 mt-3">
                            Go to the Meal Planner and add meals to your plan.
                        </p>

                        <Link
                            to="/meal-planner"
                            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-semibold mt-6 transition"
                        >
                            <FaUtensils />
                            Browse Meals
                        </Link>

                    </div>

                </div>

            ) : (

                <section className="max-w-7xl mx-auto px-5 pb-16 space-y-6">

                    <MealSection
                        title="Breakfast"
                        icon={<FaCoffee />}
                        meals={breakfast}
                    />

                    <MealSection
                        title="Lunch"
                        icon={<FaSun />}
                        meals={lunch}
                    />

                    <MealSection
                        title="Dinner"
                        icon={<FaMoon />}
                        meals={dinner}
                    />

                </section>

            )}

        </div>
    );
}

export default TodayPlan;