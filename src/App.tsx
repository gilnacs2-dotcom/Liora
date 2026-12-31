import { HashRouter, Link, Route, Routes } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { useDocumentTitle } from './hooks/useDocumentTitle';

function NotFoundPage() {
  useDocumentTitle('Page not found');
  return (
    <div className="mx-auto max-w-xl px-4 sm:px-6 py-20 text-center">
      <h1 className="font-serif text-4xl text-[#2B2B2B]">Page not found</h1>
      <p className="mt-3 text-base text-[#5C5553]">
        The page you are looking for does not exist or may have moved.
      </p>
      <Link
        to="/"
        className="mt-7 inline-flex items-center rounded-lg bg-[#9D4E5F] px-6 py-3 text-sm font-medium text-white hover:bg-[#833D4C] transition-colors min-h-[44px]"
      >
        Return home
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <CartProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/product/:id" element={<ProductDetailPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </CartProvider>
    </HashRouter>
  );
}
