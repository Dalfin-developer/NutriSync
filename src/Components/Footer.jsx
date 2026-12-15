
import React from "react";
import { Link } from "react-router-dom";
import {
    FaUtensils,
    FaHeart,
    FaInstagram,
    FaGithub,
    FaEnvelope,
    FaArrowUp
} from "react-icons/fa";

function Footer() {

    return (
        <footer className="bg-gray-950 text-white">

            <div className="max-w-7xl mx-auto px-6 py-14">

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

                    {/* Brand */}
                    <div>
                        <Link to="/" className="flex items-center gap-3 mb-5">
                            <div className="bg-orange-500 p-3 rounded-xl text-white">
                                <FaUtensils size={22} />
                            </div>

                            <h2 className="text-2xl font-extrabold tracking-tight">
                                Nutri<span className="text-orange-500">Sync</span>
                            </h2>
                        </Link>

                        <p className="text-gray-400 text-sm leading-7 max-w-xs">
                            Make everyday meal planning simple.
                            Discover recipes, plan your meals and
                            enjoy healthier food choices.
                        </p>

                    </div>


                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-bold mb-5">
                            Quick Links
                        </h3>

                        <div className="flex flex-col gap-3 text-gray-400 text-sm">

                            <Link to="/" className="hover:text-orange-400 transition">
                                Home
                            </Link>

                            <Link to="/meal-planner" className="hover:text-orange-400 transition">
                                Meal Planner
                            </Link>

                            <Link to="/favourites" className="hover:text-orange-400 transition">
                                Favourites
                            </Link>

                        </div>
                    </div>


                    {/* Features */}
                    <div>
                        <h3 className="text-lg font-bold mb-5">
                            Explore
                        </h3>

                        <div className="flex flex-col gap-3 text-gray-400 text-sm">

                            <p>🍳 Breakfast Ideas</p>
                            <p>🥗 Healthy Recipes</p>
                            <p>🔥 Calorie Tracking</p>
                            <p>❤️ Favourite Meals</p>

                        </div>
                    </div>


                    {/* Social Links */}
                    <div>
                        <h3 className="text-lg font-bold mb-5">
                            Connect With Us
                        </h3>

                        <p className="text-gray-400 text-sm mb-5">
                            Stay connected and keep planning healthy meals.
                        </p>

                        <div className="flex gap-3">

                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Instagram"
                                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-orange-500 transition"
                            >
                                <FaInstagram />
                            </a>

                            <a
                                href="https://github.com"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="GitHub"
                                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-orange-500 transition"
                            >
                                <FaGithub />
                            </a>

                            <a
                                href="mailto:hello@nutrisync.com"
                                aria-label="Email"
                                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-orange-500 transition"
                            >
                                <FaEnvelope />
                            </a>

                        </div>
                    </div>

                </div>


                {/* Bottom Section */}
                <div className="border-t border-gray-800 mt-12 pt-7 flex flex-col sm:flex-row items-center justify-between gap-4">

                    <p className="text-gray-500 text-sm text-center">
                        © {new Date().getFullYear()} NutriSync. All rights reserved.
                    </p>

                    <p className="text-gray-400 text-sm flex items-center gap-2">
                        Made with
                        <FaHeart className="text-orange-500" />
                        for healthier living
                    </p>

                    <button
                        onClick={() => window.scrollTo({
                            top: 0,
                            behavior: "smooth"
                        })}
                        className="flex items-center gap-2 text-orange-500 hover:text-orange-400 text-sm font-semibold transition"
                    >
                        Back to top
                        <FaArrowUp />
                    </button>

                </div>

            </div>

        </footer>
    );
}

export default Footer;

