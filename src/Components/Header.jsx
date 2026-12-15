import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";


function Header() {

   const [menuOpen, setMenuOpen] = useState(false);

    const navItems = [
        { name: "Home", path: "/" },
        { name: "Meal Planner", path: "/meal-planner" },
        { name: "Favourites", path: "/favourites" }
    ];

    return (
        <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-green-100">

            <div className="max-w-7xl mx-auto px-5 md:px-8">

                <div className="h-20 flex items-center justify-between">

                    {/* LOGO */}
                    <Link to="/" className="flex items-center gap-2.5">

                        <div className="w-11 h-11 rounded-xl bg-orange-100 flex items-center justify-center text-2xl">
                            🥗
                        </div>

                        <div>
                            <h1 className="text-2xl font-extrabold text-orange-600 tracking-tight">
                                NutriSync
                            </h1>

                            <p className="text-[10px] text-gray-500 font-medium tracking-widest uppercase">
                                Eat Healthy • Live Happy
                            </p>
                        </div>

                    </Link>


                    {/* DESKTOP NAVIGATION */}
                    <nav className="hidden md:flex items-center gap-2">

                        {navItems.map((item) => (

                            <NavLink
                                key={item.name}
                                to={item.path}
                                end={item.path === "/"}
                                className={({ isActive }) =>
                                    `px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                                        isActive
                                            ? "bg-orange-100 text-orange-600"
                                            : "text-gray-600 hover:bg-orange-50 hover:text-orange-600"
                                    }`
                                }
                            >
                                {item.name}
                            </NavLink>

                        ))}

                    </nav>


                    {/* DESKTOP BUTTON */}
                    <Link
                        to="/meal-planner"
                        className="hidden md:flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-full font-semibold text-sm shadow-md shadow-green-200 transition-all duration-300 hover:-translate-y-0.5"
                    >
                        <span>🍽️</span>
                        Plan a Meal
                    </Link>


                    {/* MOBILE MENU BUTTON */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="md:hidden w-11 h-11 flex items-center justify-center rounded-xl bg-orange-50 text-orange-600 text-2xl hover:bg-orange-100 transition"
                        aria-label="Toggle navigation menu"
                        aria-expanded={menuOpen}
                    >
                        {menuOpen ? "✕" : "☰"}
                    </button>

                </div>


                {/* MOBILE NAVIGATION */}
                {menuOpen && (

                    <div className="md:hidden pb-5 pt-2 border-t border-green-100">

                        <nav className="flex flex-col gap-2">

                            {navItems.map((item) => (

                                <NavLink
                                    key={item.name}
                                    to={item.path}
                                    end={item.path === "/"}
                                    onClick={() => setMenuOpen(false)}
                                    className={({ isActive }) =>
                                        `px-4 py-3 rounded-xl font-semibold text-sm transition ${
                                            isActive
                                                ? "bg-green-100 text-orange-600"
                                                : "text-gray-600 hover:bg-orange-50 hover:text-orange-600"
                                        }`
                                    }
                                >
                                    {item.name}
                                </NavLink>

                            ))}

                            <Link
                                to="/meal-planner"
                                onClick={() => setMenuOpen(false)}
                                className="mt-2 bg-green-600 hover:bg-green-700 text-white text-center py-3 rounded-xl font-semibold transition"
                            >
                                🍽️ Plan a Meal
                            </Link>

                        </nav>

                    </div>

                )}

            </div>

        </header>)
}

export default Header;
