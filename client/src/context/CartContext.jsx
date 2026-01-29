import {createContext, useContext, useMemo} from 'react';
import useLocalStorage from '../hooks/UseLocalStorage.jsx';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useLocalStorage('cartItems', []);

    const addToCart = (item) => {
        setCartItems(prev => {
            const existingItemIndex = prev.findIndex(i => i.id === item.id);
            if (existingItemIndex >= 0) {
                return [...prev.slice(0, existingItemIndex), {...item, qty: prev[existingItemIndex].qty + 1}, ...prev.slice(existingItemIndex + 1)];
            } else {
                return [...prev, {...item, qty: 1}];
            }
        });
    }

    const updateQty = (id, qty) => {
        setCartItems(cartItems.map(i => i.id === id ? {...i, qty} : i));
    }
    const clearCart = () => {
        setCartItems([]);
    }

    const removeFromCart = (id) => setCartItems(cartItems.filter(item => item.id !== id));

    const totalItems = cartItems.reduce((sum, i) => sum + i.qty, 0);
    const subTotal = cartItems.reduce((sum, i) => sum + i.qty * i.price, 0);

    const value = useMemo((
    ) => ({
        cartItems,
        addToCart,
        clearCart,
        removeFromCart,
        totalItems,
        subTotal,
        updateQty
    }), [cartItems, subTotal, totalItems]);

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    )
}

export function useCart() {
    return useContext(CartContext);
}