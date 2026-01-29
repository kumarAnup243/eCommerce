import { createContext, useContext, useMemo, useState, useEffect } from 'react';
import {fetchProductById, fetchProducts} from '../api/api';

const ProductsContext = createContext();

export const ProductsProvider = ({ children }) => {
    const [products, setProducts] = useState([]);
    const [currentProduct, setCurrentProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const loadProducts = async () => {
        try {
            const fetchedProducts = await fetchProducts();
            setProducts(fetchedProducts);
        } catch (error) {
            setError(error);
        } finally {
            setLoading(false);
        }
    }

    const getProductById = async (id) => {
        try {
            const product = await fetchProductById(id);
            setCurrentProduct(product);
        } catch (error) {
            setError(error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadProducts();
    }, [])

    const value = useMemo(() => ({ products, loading, error, getProductById, currentProduct }), [products, loading, error, currentProduct]);

    return (
        <ProductsContext.Provider value={value}>
            {children}
        </ProductsContext.Provider>
    )
}

export const useProductsContext = () => useContext(ProductsContext);