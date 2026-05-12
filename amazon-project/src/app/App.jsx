
import '../styles/App.css'
import Home from './pages/Home.jsx';
import {Route, Routes} from 'react-router-dom';
import Category from './pages/Category.jsx';
import { CartProvider } from './providers.jsx';
import Checkout from './pages/Checkout.jsx';

function App() {

  return (
        <CartProvider>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/category" element={<Category />} />
                <Route path="/cart" element={<Checkout />} />
            </Routes>
        </CartProvider>
  )
}     

export default App
