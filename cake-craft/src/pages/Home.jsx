import React from "react";
import { Link } from "react-router-dom";
import { cakes } from "../data/cake";
import CakeCard from "../components/CakeCard";
import { ArrowRight, Sparkles, ShieldCheck, Clock } from "lucide-react";

function Home() {
    const bestsellers = cakes.slice(0, 3);

    return (
        <div className="bg-[#FFFDF9] min-h-screen">
            {/* Hero Section */}
            <section className="max-w-6xl mx-auto px-4 py-12 md:py-20 grid md:grid-cols-2 gap-10 items-center">
                <div className="space-y-6">
                    <span className="inline-flex items-center gap-2 bg-rose-50 text-rose-700 text-sm font-semibold px-3.5 py-1.5 rounded-full">
                        <Sparkles className="w-4 h-4" /> Freshly Baked in Bengaluru
                    </span>
                    <h1 className="text-4xl md:text-5xl font-bold text-[#291D18] leading-tight">
                        Handcrafted Cakes for Every Sweet Celebration
                    </h1>
                    <p className="text-stone-600 text-lg">
                        100% eggless options, premium Belgian chocolate, and same-day doorstep delivery across the city.
                    </p>
                    <div className="flex flex-wrap gap-4 pt-2">
                        <Link
                            to="/menu"
                            className="inline-flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white font-semibold px-6 py-3.5 rounded-xl transition"
                        >
                            Explore Menu <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>

                <div className="rounded-3xl overflow-hidden shadow-lg border border-rose-100 h-80 md:h-[420px]">
                    <img
                        src="public/cakeimage1.jpg"
                        alt="Signature Belgian Chocolate Cake"
                        className="w-full h-full object-cover"
                    />
                </div>
            </section>

            {/* Bestsellers Section */}
            <section className="max-w-6xl mx-auto px-4 py-12">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h2 className="text-2xl md:text-3xl font-bold text-[#291D18]">Our Bestsellers</h2>
                        <p className="text-stone-500 text-sm mt-1">Most loved flavors ordered this week</p>
                    </div>
                    <Link
                        to="/menu"
                        className="text-rose-600 hover:text-rose-700 font-semibold text-sm flex items-center gap-1"
                    >
                        View Full Menu <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {bestsellers.map((cake) => (
                        <CakeCard key={cake.id} cake={cake} />
                    ))}
                </div>
            </section>

            {/* Trust Highlights */}
            <section className="max-w-6xl mx-auto px-4 py-12 border-t border-rose-100">
                <div className="grid md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-2xl border border-rose-100 flex items-start gap-4">
                        <ShieldCheck className="w-8 h-8 text-green-600 shrink-0" />
                        <div>
                            <h3 className="font-bold text-[#291D18]">100% Eggless Kitchen</h3>
                            <p className="text-sm text-stone-600 mt-1">Baked fresh on order with pure vegetarian ingredients.</p>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-rose-100 flex items-start gap-4">
                        <Clock className="w-8 h-8 text-rose-600 shrink-0" />
                        <div>
                            <h3 className="font-bold text-[#291D18]">Same-Day Delivery</h3>
                            <p className="text-sm text-stone-600 mt-1">Choose flexible 3-hour delivery slots or store pickup.</p>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-rose-100 flex items-start gap-4">
                        <Sparkles className="w-8 h-8 text-amber-500 shrink-0" />
                        <div>
                            <h3 className="font-bold text-[#291D18]">Premium Ingredients</h3>
                            <p className="text-sm text-stone-600 mt-1">Real fruit compotes, saffron, and couverture chocolate.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Home;
