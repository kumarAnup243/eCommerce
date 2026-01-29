import useProducts from "../hooks/UseProducts.jsx";
import ProductGrid from "../components/ProductGrid.jsx";
import LoadMoreButton from "../components/LoadMoreButton.jsx";
import {useProductsContext} from "../context/ProductsContext.jsx";

const ProductsListPage = () => {
    const { products: allProducts, loading, error } = useProductsContext();
    const { products: displayProducts, loadMore, canLoadMore } = useProducts(allProducts);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error.message}</div>;

    return (
        <div className="max-w-6xl mx-auto p-6">
            <ProductGrid products={displayProducts} />
            <div className="flex justify-center w-full">
                <LoadMoreButton onClick={loadMore} disabled={!canLoadMore} />
            </div>
        </div>
    )
}

export default ProductsListPage;