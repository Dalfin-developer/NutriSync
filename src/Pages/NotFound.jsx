import React from "react";
import { Link } from "react-router-dom";
import {
    FaUtensils,
    FaHome,
    FaArrowLeft
} from "react-icons/fa";

function NotFound() {
    return (
        <div className="min-h-screen bg-orange-50 flex items-center justify-center px-6">

            <div className="max-w-xl w-full text-center">

                {/* Icon */}
                <div className="flex justify-center mb-6">

                    <div className="w-24 h-24 bg-orange-100 text-orange-500 rounded-full flex items-center justify-center text-4xl shadow-sm">
                        <FaUtensils />
                    </div>

                </div>

                {/* 404 */}
                <h1 className="text-7xl md:text-9xl font-extrabold text-orange-500">
                    404
                </h1>

                {/* Title */}
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4">
                    Page Not Found
                </h2>

                {/* Description */}
                <p className="text-gray-500 leading-7 mt-4 max-w-md mx-auto">
                    Looks like you are navigating to wrong url.
                </p>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">

                    <Link
                        to="/"
                        className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-semibold shadow-md shadow-orange-100 transition duration-300"
                    >
                        <FaHome />
                        Go Home
                    </Link>

                    <button
                        onClick={() => window.history.back()}
                        className="inline-flex items-center justify-center gap-2 bg-white border border-orange-200 text-orange-600 hover:bg-orange-100 px-6 py-3 rounded-xl font-semibold transition duration-300"
                    >
                        <FaArrowLeft />
                        Go Back
                    </button>

                </div>

            </div>

        </div>
    );
}

export default NotFound;
