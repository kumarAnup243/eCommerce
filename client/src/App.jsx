import './App.css'
import {Toaster} from 'sonner';
import { Route, Routes} from "react-router-dom";
import {CartProvider} from "./context/CartContext.jsx";
import {ProductsProvider} from "./context/ProductsContext.jsx";
import Navbar from "./components/Navbar.jsx";
import ProductsListPage from "./pages/ProductsListPage.jsx";
import Cart from "./pages/Cart.jsx";
import ProductDetail from "./components/ProductDetail.jsx";

function App() {

    return (
        <CartProvider>
            <ProductsProvider>
                <Toaster
                    position="top-center"
                    richColors
                    closeButton
                    theme="system"
                />
                <Navbar/>
                <Routes>
                    <Route path="/" element={<ProductsListPage/>}/>
                    <Route path="/cart" element={<Cart/>}/>
                    <Route path="/products/:id" element={<ProductDetail />} />
                </Routes>
            </ProductsProvider>
        </CartProvider>
    )
}

export default App
