import ProductCard from './ProductCard';

const ProductGrid = ({ products }) => {
    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-3">
            {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
    );
}

export default ProductGrid;