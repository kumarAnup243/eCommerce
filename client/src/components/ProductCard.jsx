import {useCart} from "../context/CartContext.jsx";
import {useNavigate} from "react-router-dom";

// {
//     "id": 1,
//     "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
//     "price": 109.95,
//     "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
//     "category": "men's clothing",
//     "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
//     "rating": {
//     "rate": 3.9,
//         "count": 120
// }
// }

const ProductCard = ({product}) => {

    const { cartItems, addToCart, removeFromCart, updateQty } = useCart();

    const cartItem = cartItems.find((item) => item.id === product.id);
    const quantity = cartItem ? cartItem.qty : 0;

    const navigate = useNavigate();
    const handleOnClick = (id) => {
        navigate(`/products/${id}`);
    }

    return (
        <div onClick={() => handleOnClick(product.id)} className="flex flex-col w-full max-w-75 bg-white rounded-lg border border-gray-200 p-4">

            <div className="flex h-48 w-full items-center justify-center mb-4 bg-white">
                <img
                    src={product.image}
                    alt={product.title}
                    className="h-full w-full object-contain"
                />
            </div>

            <div className="flex flex-col grow">
                <div className="flex items-center justify-between">
                    <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">
          {product.category}
        </p>
                    <p className="text-xs text-blue-600 font-medium">
                        {product.rating.rate}
                        <span className="text-xs ml-1 text-blue-600 font-medium">
                            ({product.rating.count})
                        </span>
                    </p>
                </div>


                <h3 className="text-sm font-medium text-gray-800 line-clamp-2 mb-2 min-h-10">
                    {product.title}
                </h3>

                {/* Price & Controls */}
                <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-lg font-semibold text-gray-900">
            ${product.price}
          </span>

                    {!cartItem ? (
                        <button
                            onClick={() => addToCart(product)}
                            className="px-4 py-2 bg-black text-white text-xs font-medium rounded hover:opacity-80 transition-opacity"
                        >
                            Add to Cart
                        </button>
                    ) : (
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => quantity > 1 ? updateQty(product.id, quantity - 1) : removeFromCart(product.id)}
                                className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200"
                            >
                                -
                            </button>
                            <span className="text-sm font-medium w-4 text-center">{quantity}</span>
                            <button
                                onClick={() => updateQty(product.id, quantity + 1)}
                                className="w-8 h-8 flex items-center justify-center rounded-full bg-black text-white hover:opacity-80"
                            >
                                +
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ProductCard;