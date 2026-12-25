import React, { useState } from "react";
import { cakes } from "../data/cake";
import CakeCard from "../components/CakeCard";
import { Search } from "lucide-react";

const CATEGORIES = ["All", "Chocolate", "Birthday", "Anniversary"];

function Menu() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");

    const filteredCakes = cakes.filter((cake) => {
        const matchesCategory =
            selectedCategory === "All" || cake.category === selectedCategory;
        const matchesSearch =
            cake.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            cake.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="bg-[#FFFDF9] min-h-screen py-10">
            <div className="max-w-6xl mx-auto px-4">
                <h1 className="text-3xl font-bold text-[#291D18]">Our Cake Menu</h1>
                <p className="text-stone-600 mt-1">Pick a cake to add straight to your cart</p>

                {/* Search & Category Filter Bar */}
                <div className="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    {/* Category Pills */}
                    <div className="flex flex-wrap gap-2">
                        {CATEGORIES.map((category) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-4 py-2 rounded-full text-sm font-semibold transition cursor-pointer ${
                                    selectedCategory === category
                                        ? "bg-rose-600 text-white"
                                        : "bg-white border border-stone-200 text-stone-700 hover:border-rose-300"
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    {/* Search Input */}
                    <div className="relative w-full md:w-72">
                        <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search cakes..."
                            className="w-full bg-white border border-stone-200 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-rose-600"
                        />
                    </div>
                </div>

                {/* Cake Grid or Empty State */}
                {filteredCakes.length > 0 ? (
                    <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredCakes.map((cake) => (
                            <CakeCard key={cake.id} cake={cake} />
                        ))}
                    </div>
                ) : (
                    <div className="mt-16 text-center py-12 bg-white rounded-2xl border border-rose-100">
                        <p className="text-lg font-semibold text-[#291D18]">No cakes matched your filter</p>
                        <p className="text-sm text-stone-500 mt-1">Try clearing your search or switching category.</p>
                        <button
                            onClick={() => {
                                setSearchQuery("");
                                setSelectedCategory("All");
                            }}
                            className="mt-4 bg-rose-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl cursor-pointer"
                        >
                            Reset Filters
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Menu;
