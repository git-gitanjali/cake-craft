import React from "react";
import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { ShoppingBag, Cake } from "lucide-react";

function Header() {
    const cartItems = useSelector((state) => state.cart.items);
    const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <header className="sticky top-0 z-40 bg-[#FFFDF9]/95 backdrop-blur border-b border-rose-100">
            <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
                {/* Brand Logo */}
                <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-[#291D18]">
                    <Cake className="w-7 h-7 text-rose-600" />
                    <span>Crumb & Craft</span>
                </Link>

                {/* Navigation Links */}
                <nav className="flex items-center gap-6 font-medium text-[#291D18]">
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            isActive ? "text-rose-600 font-semibold" : "hover:text-rose-600 transition"
                        }
                    >
                        Home
                    </NavLink>
                    <NavLink
                        to="/menu"
                        className={({ isActive }) =>
                            isActive ? "text-rose-600 font-semibold" : "hover:text-rose-600 transition"
                        }
                    >
                        Menu
                    </NavLink>
                </nav>

                {/* Cart Button with Live Badge */}
                <Link
                    to="/checkout"
                    className="relative flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 rounded-full font-medium transition"
                >
                    <ShoppingBag className="w-5 h-5" />
                    <span className="hidden sm:inline">Cart</span>
                    {totalCount > 0 && (
                        <span className="bg-white text-rose-600 text-xs font-bold px-2 py-0.5 rounded-full">
                            {totalCount}
                        </span>
                    )}
                </Link>
            </div>
        </header>
    );
}

export default Header;
