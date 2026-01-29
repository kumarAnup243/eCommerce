import { useState, useMemo } from 'react';

const useProducts = (allProducts, pageSize = 9) => {

    const [visibleProducts, setVisibleProducts] = useState(pageSize);
    const products = useMemo(() => allProducts.slice(0, visibleProducts), [allProducts, visibleProducts]);

    const canLoadMore = visibleProducts < allProducts.length;

    const loadMore = () => {
        setVisibleProducts(v => v + pageSize);
    };

    return { products, canLoadMore ,loadMore };

}

export default useProducts;