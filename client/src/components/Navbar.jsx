import {useCart} from "../context/CartContext.jsx";
import { NavLink } from 'react-router-dom';

const Navbar = () => {
    const { totalItems } = useCart();

    return (
        <div className="bg-gray-100">
            <div className="flex justify-between p-4 max-w-7xl mx-auto">
                <h1 className="font-bold text-lg">Ecommerce</h1>
                <div className="flex gap-6">
                    <NavLink className="text-md font-semibold text-blue-500" to="/">Products </NavLink>
                    <NavLink className="text-md font-semibold text-blue-500" to="/cart">Cart
                        {totalItems > 0 && (
                            <span className="absolute top-2 right-18 px-2 bg-red-500 text-white text-xs rounded-lg items-center">
                                {totalItems}
                            </span>
                        )}
                    </NavLink>
                </div>
            </div>
        </div>
    )
}

export default Navbar