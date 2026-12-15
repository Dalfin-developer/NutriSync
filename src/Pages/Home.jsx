
import React from "react";
import { Link } from "react-router-dom";
import {FaArrowRight,FaCoffee,FaSun,FaMoon,FaUtensils} from "react-icons/fa";

function Home() {

    const mealCategories = [
        {
            title: "Breakfast",
            description: "Start your day with a delicious and healthy breakfast.",
            icon: <FaCoffee />,
            bg: "bg-orange-100",
            color: "text-orange-600"
        },
        {
            title: "Lunch",
            description: "Enjoy balanced and satisfying meals for your afternoon.",
            icon: <FaSun />,
            bg: "bg-amber-100",
            color: "text-amber-600"
        },
        {
            title: "Dinner",
            description: "Discover tasty meals for a perfect evening.",
            icon: <FaMoon />,
            bg: "bg-orange-100",
            color: "text-orange-700"
        }
    ];

    return (
        <div className="bg-orange-50 min-h-screen">

            {/* HERO SECTION */}
            <section className="max-w-7xl mx-auto px-6 py-16 md:py-24">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                    {/* LEFT CONTENT */}
                    <div>

                        <span className="inline-block bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                            🍊 Eat Better, Feel Better
                        </span>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
                                                     Your Meals,
                            <span className="text-orange-500 block">
                                Your Way!
                            </span>
                        </h1>

                        <p className="text-gray-600 text-base md:text-lg leading-8 mt-6 max-w-xl">
                            Discover delicious recipes, plan your daily meals
                            and keep track of your calories. Make healthy
                            eating simple and enjoyable with NutriSync.
                        </p>

                        <div className="flex max-w-lg gap-4 mt-8">

                            <Link
                                to="/meal-planner"
                                className="flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white px-7 py-3.5 rounded-xl font-semibold shadow-lg shadow-orange-200 transition duration-300 hover:-translate-y-1"
                            >
                                Explore Meals
                                <FaArrowRight />
                            </Link>

                            <Link
                                to="/favourites"
                                className="flex items-center gap-2 border-2 border-orange-300 text-orange-700 hover:bg-orange-100 px-7 py-3.5 rounded-xl font-semibold transition duration-300"
                            >
                                My Favourites
                            </Link>

                        </div>

                    </div>


                    {/* RIGHT side */}
                    <div className="relative flex justify-center items-center">

                        <div className="w-72 h-72 sm:w-96 sm:h-96 bg-orange-200 rounded-full flex items-center justify-center">

                            <div className="w-60 h-60 sm:w-80 sm:h-80 bg-white rounded-full shadow-xl flex items-center justify-center">

                                <div className="text-center">

                                    <div className="text-8xl sm:text-9xl">
                                        🥗
                                    </div>

                                    <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mt-3">
                                        Fresh & Healthy
                                    </h3>

                                    <p className="text-sm text-gray-500 mt-2">
                                        Good food, good mood!
                                    </p>

                                </div>

                            </div>

                        </div>

                        <div className="absolute top-5 right-0 sm:right-5 bg-white shadow-lg rounded-xl px-4 py-3">
                            <p className="text-orange-500 font-bold">
                                ❤️ Eat Well
                            </p>
                            <p className="text-xs text-gray-500">
                                Live Healthy
                            </p>
                        </div>

                        <div className="absolute bottom-5 left-0 sm:left-5 bg-white shadow-lg rounded-xl px-4 py-3">
                            <p className="text-orange-600 font-bold">
                                🍎 Fresh Choices
                            </p>
                            <p className="text-xs text-gray-500">
                                Every single day
                            </p>
                        </div>

                    </div>

                </div>

            </section>


            {/* MEAL CATEGORIES */}
            <section className="bg-white py-16 md:py-20">

                <div className="max-w-7xl mx-auto px-6">

                    <div className="text-center mb-12">

                        <span className="text-orange-600 font-bold text-sm tracking-widset uppercase">
                            Explore Meals
                        </span>

                        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3">
                            What Are You Having Today?
                        </h2>

                        <p className="text-gray-500 mt-4 max-w-xl mx-auto leading-7">
                            Choose from different meal categories and
                            create your perfect daily meal plan.
                        </p>

                    </div>


                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">

                        {mealCategories.map((meal, index) => (

                            <Link
                                to="/meal-planner"
                                key={index}
                                className="group bg-orange-50 border border-orange-100 rounded-2xl p-8 hover:shadow-xl hover:shadow-orange-100 hover:-translate-y-2 transition duration-300"
                            >

                                <div className={`w-16 h-16 rounded-2xl ${meal.bg} ${meal.color} flex items-center justify-center text-3xl mb-6`}>
                                    {meal.icon}
                                </div>

                                <h3 className="text-xl font-bold text-gray-800 mb-3">
                                    {meal.title}
                                </h3>

                                <p className="text-gray-500 leading-7 text-sm">
                                    {meal.description}
                                </p>

                                <div className="flex items-center gap-2 text-orange-600 font-semibold text-sm mt-6">
                                    Explore Meals
                                    <FaArrowRight className="group-hover:translate-x-2 transition duration-300" />
                                </div>

                            </Link>

                        ))}

                    </div>

                </div>

            </section>


            {/* BOTTOM CTA */}
            <section className="max-w-7xl mx-auto px-6 py-16">

                <div className="bg-orange-500 rounded-3xl px-7 py-12 md:px-14 md:py-14 flex flex-col md:flex-row items-center justify-between gap-8">

                    <div className="text-center md:text-left">

                        <div className="text-4xl mb-4">
                            🍽️
                        </div>

                        <h2 className="text-3xl md:text-4xl font-extrabold text-white">
                            Ready to Plan Your Meals?
                        </h2>

                        <p className="text-orange-100 mt-4 leading-7 max-w-xl">
                            Explore recipes and create your own daily
                            meal plan with NutriSync.
                        </p>

                    </div>

                    <Link
                        to="/meal-planner"
                        className="bg-white text-orange-600 hover:bg-orange-50 px-7 py-4 rounded-xl font-bold flex items-center gap-3 transition duration-300 shadow-lg "
                    >
                        Start Planning
                        <FaArrowRight />
                    </Link>

                </div>

            </section>

        </div>
    );
}

export default Home;
