import {useCart} from "../context/CartContext.jsx";
import {useProductsContext} from "../context/ProductsContext.jsx";
import {useParams} from "react-router-dom";
import {useEffect} from "react";

const ProductDetail = () => {
    const { id } = useParams();
    const { getProductById, currentProduct, clearCurrentProduct, loading, error } = useProductsContext();
    const { cartItems, addToCart, removeFromCart, updateQty } = useCart();

    const cartItem = cartItems.find((item) => item.id === currentProduct.id);
    const quantity = cartItem ? cartItem.qty : 0;

    useEffect(() => {
        getProductById(id);

        return () => {
            clearCurrentProduct();
        }
    }, [id])

    if (loading) return <div className="flex items-center justify-center text-lg h-screen">Loading...</div>;
    if (error) return <div >Error: {error.message}</div>;
    if (!currentProduct) return <div className="flex items-center justify-center text-lg h-screen">No products with this id</div>

    return (
        <div className="max-w-6xl mx-auto p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                <div className="flex items-center justify-center bg-white rounded-lg border border-gray-200 p-8">
                    <img
                        src={currentProduct.image}
                        alt={currentProduct.title}
                        className="max-h-96 w-full object-contain"
                    />
                </div>

                <div className="flex flex-col space-y-6">

                    <span className="text-sm text-gray-500 uppercase tracking-wider">
                        {currentProduct.category}
                    </span>

                    <h1 className="text-3xl font-bold text-gray-900">
                        {currentProduct.title}
                    </h1>

                    <div className="flex items-center gap-2">
                        <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                                <span
                                    key={i}
                                    className={`text-lg ${
                                        i < Math.floor(currentProduct.rating.rate)
                                            ? 'text-yellow-400'
                                            : 'text-gray-300'
                                    }`}
                                >
                                    ★
                                </span>
                            ))}
                        </div>
                        <span className="text-sm text-gray-600">
                            {currentProduct.rating.rate} ({currentProduct.rating.count} reviews)
                        </span>
                    </div>

                    <div className="text-4xl font-bold text-gray-900">
                        ${currentProduct.price}
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-gray-900">Description</h3>
                        <p className="text-gray-700 leading-relaxed">
                            {currentProduct.description}
                        </p>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-gray-200">
                        {!cartItem ? (
                            <button
                                onClick={() => addToCart(currentProduct)}
                                className="w-full px-6 py-3 bg-black text-white font-medium rounded-lg hover:opacity-80 transition-opacity"
                            >
                                Add to Cart
                            </button>
                        ) : (
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-lg font-medium text-gray-900">Quantity:</span>
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => quantity > 1 ? updateQty(currentProduct.id, quantity - 1) : removeFromCart(currentProduct.id)}
                                            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 font-semibold"
                                        >
                                            -
                                        </button>
                                        <span className="text-lg font-semibold w-8 text-center">{quantity}</span>
                                        <button
                                            onClick={() => updateQty(currentProduct.id, quantity + 1)}
                                            className="w-10 h-10 flex items-center justify-center rounded-full bg-black text-white hover:opacity-80 font-semibold"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                                <button
                                    onClick={() => removeFromCart(currentProduct.id)}
                                    className="w-full px-6 py-3 bg-red-500 text-white font-medium rounded-lg hover:bg-red-600 transition-colors"
                                >
                                    Remove from Cart
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;