import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";

function CakeCard({ cake }) {
    const dispatch = useDispatch();

    const handleDirectAdd = () => {
        dispatch(
            addToCart({
                id: cake.id,
                name: cake.name,
                image: cake.image,
                weight: "1 kg",
                flavor: cake.flavors[0],
                message: "No message",
                price: cake.pricePerKg,
            })
        );
    };

    return (
        <div className="bg-white rounded-2xl border border-rose-100 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col">
            <div className="relative h-52 overflow-hidden bg-rose-50">
                <img
                    src={cake.image}
                    alt={cake.name}
                    className="w-full h-full object-cover hover:scale-105 transition duration-300"
                />
                {cake.isEggless && (
                    <span className="absolute top-3 left-3 bg-green-50 text-green-700 border border-green-200 text-xs font-semibold px-2.5 py-1 rounded-full">
                        🟢 100% Eggless
                    </span>
                )}
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                    <span className="text-xs font-medium text-rose-600 uppercase tracking-wide">
                        {cake.category}
                    </span>
                    <h3 className="text-lg font-bold text-[#291D18] mt-1">{cake.name}</h3>
                    <p className="text-sm text-stone-600 mt-1 line-clamp-2">{cake.description}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between">
                    <div>
                        <span className="text-xs text-stone-500 block">Price (1 kg)</span>
                        <span className="text-lg font-bold text-[#291D18]">₹{cake.pricePerKg}</span>
                    </div>
                    <button
                        onClick={handleDirectAdd}
                        className="bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition cursor-pointer"
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
}

export default CakeCard;

