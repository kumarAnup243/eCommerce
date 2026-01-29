import { useCart } from "../context/CartContext.jsx";
import { Link } from 'react-router-dom';

const Cart = () => {
    const { cartItems, updateQty, removeFromCart, subTotal, clearCart } = useCart();


    if (!cartItems.length) return (
        <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4">
            <h2 className="text-2xl font-bold text-gray-800">Your cart is empty</h2>
            <p className="text-gray-500">Looks like you haven't added anything yet.</p>
            <Link
                to="/"
                className="px-6 py-2 bg-black text-white rounded-md hover:opacity-80 transition"
            >
                Start Shopping
            </Link>
        </div>
    );

    return (
        <div className="max-w-6xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                <div className="lg:col-span-2 space-y-4">
                    {cartItems.map((item) => (
                        <div key={item.id} className="flex gap-4 p-4 border border-gray-200 rounded-lg bg-white">
                            <div className="w-24 h-24 shrink-0 bg-gray-50 p-2 rounded-md">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-contain"
                                />
                            </div>

                            {/* Product Details */}
                            <div className="flex-1 flex flex-col justify-between">
                                <div className="flex justify-between items-start gap-4">
                                    <div>
                                        <h3 className="font-medium text-gray-900 line-clamp-1">{item.title}</h3>
                                        <p className="text-sm text-gray-500 capitalize">{item.category}</p>
                                    </div>
                                    <p className="font-bold text-gray-900">${item.price}</p>
                                </div>

                                <div className="flex justify-between items-center mt-4">
                                    {/* Qty Controls */}
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => item.qty > 1 ? updateQty(item.id, item.qty - 1) : removeFromCart(item.id)}
                                            className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200"
                                        >
                                            -
                                        </button>
                                        <span className="w-4 text-center font-medium text-sm">{item.qty}</span>
                                        <button
                                            onClick={() => updateQty(item.id, item.qty + 1)}
                                            className="w-8 h-8 flex items-center justify-center rounded-full bg-black text-white hover:opacity-80"
                                        >
                                            +
                                        </button>
                                    </div>

                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="text-sm text-red-500 hover:text-red-700 underline"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}

                    <button
                        onClick={clearCart}
                        className="text-sm text-gray-500 hover:text-black underline mt-4"
                    >
                        Clear Shopping Cart
                    </button>
                </div>

                <div className="lg:col-span-1">
                    <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 sticky top-4">
                        <h2 className="text-lg font-bold mb-4">Order Summary</h2>

                        <div className="space-y-3 mb-6">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span>${subTotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Shipping</span>
                                <span>Free</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Tax</span>
                                <span>$0.00</span>
                            </div>
                            <div className="h-px bg-gray-300 my-4"></div>
                            <div className="flex justify-between font-bold text-lg text-gray-900">
                                <span>Total</span>
                                <span>${subTotal.toFixed(2)}</span>
                            </div>
                        </div>

                        <button className="w-full bg-black text-white py-3 rounded-md font-medium hover:opacity-90 transition">
                            Checkout
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Cart;