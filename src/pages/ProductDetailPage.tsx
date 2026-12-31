import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Minus, Plus, ShoppingBag } from 'lucide-react';
import { STORE_CONFIG, buildWhatsAppChatUrl, formatPrice } from '../config';
import { getProductById, getRelatedProducts } from '../data/products';
import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const product = id ? getProductById(id) : undefined;
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [id]);

  useDocumentTitle(
    product ? product.name : 'Product not found',
    product ? product.shortDescription : `Browse our full beauty catalog at ${STORE_CONFIG.brandName}.`
  );

  if (!product) {
    return (
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="font-serif text-3xl sm:text-4xl text-[#2B2B2B]">
          Product not found
        </h1>
        <p className="mt-3 text-base text-[#5C5553]">
          This item may have been removed or the link may be incorrect.
        </p>
        <Link
          to="/shop"
          className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#9D4E5F] px-6 py-3 text-sm font-medium text-white hover:bg-[#833D4C] transition-colors min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to shop</span>
        </Link>
      </div>
    );
  }

  const relatedProducts = getRelatedProducts(product, 3);
  const inquiryUrl = buildWhatsAppChatUrl(
    `Hello ${STORE_CONFIG.brandName}, I have a question about ${product.name} (${product.size}).`
  );

  const handleAddToCart = () => {
    addItem(product.id, quantity);
    setQuantity(1);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-8">
      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="flex flex-wrap items-center gap-2 text-xs text-[#5C5553]">
          <li>
            <Link to="/" className="hover:text-[#9D4E5F] transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link to="/shop" className="hover:text-[#9D4E5F] transition-colors">
              Shop
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              to={`/shop?category=${encodeURIComponent(product.category)}`}
              className="hover:text-[#9D4E5F] transition-colors"
            >
              {product.category}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-[#2B2B2B] font-medium">
            {product.name}
          </li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Product image */}
        <div className="lg:col-span-6 lg:sticky lg:top-24">
          <div className="overflow-hidden rounded-2xl bg-[#F5EEEC] aspect-square">
            <SafeImage
              src={product.image}
              alt={product.imageAlt}
              loading="eager"
              fallbackLabel={product.name}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Contiguous purchase module */}
        <div className="lg:col-span-6">
          <div className="flex items-center gap-2 text-xs text-[#5C5553]">
            <span>{product.category}</span>
            <span aria-hidden="true">·</span>
            <span>{product.size}</span>
          </div>

          <h1 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[2.6rem] leading-tight text-[#2B2B2B]">
            {product.name}
          </h1>

          <p className="mt-4 text-2xl font-medium text-[#2B2B2B] tabular-nums">
            {formatPrice(product.price)}
          </p>

          <p className="mt-5 text-base leading-relaxed text-[#5C5553]">
            {product.shortDescription}
          </p>

          {/* Quantity selector + Add to cart */}
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="inline-flex items-center justify-between rounded-lg border border-[#DCD0CC] bg-white w-fit">
              <button
                type="button"
                onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
                className="p-3 text-[#2B2B2B] hover:bg-[#F5EEEC] disabled:opacity-40 disabled:cursor-not-allowed transition-colors rounded-l-lg cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
              >
                <Minus className="w-4 h-4" aria-hidden="true" />
              </button>
              <span
                className="w-12 text-center text-sm font-medium text-[#2B2B2B] tabular-nums"
                aria-live="polite"
                aria-label={`Quantity: ${quantity}`}
              >
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((prev) => Math.min(99, prev + 1))}
                disabled={quantity >= 99}
                aria-label="Increase quantity"
                className="p-3 text-[#2B2B2B] hover:bg-[#F5EEEC] disabled:opacity-40 disabled:cursor-not-allowed transition-colors rounded-r-lg cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#9D4E5F] px-6 py-3 text-sm font-medium text-white hover:bg-[#833D4C] active:scale-[0.99] transition-colors min-h-[44px] cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span>
                Add to cart — {formatPrice(product.price * quantity)}
              </span>
            </button>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-[#5C5553]">
            Orders are sent on WhatsApp with no online payment required. Have a question first?{' '}
            <a
              href={inquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#9D4E5F] underline underline-offset-4 hover:text-[#833D4C]"
            >
              Ask us on WhatsApp
            </a>
            .
          </p>

          {/* Details: ingredients & usage */}
          <div className="mt-10 border-t border-[#E5DCD9] divide-y divide-[#E5DCD9]">
            <section className="py-6">
              <h2 className="font-serif text-xl text-[#2B2B2B]">Ingredients</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5C5553]">
                {product.ingredients}
              </p>
            </section>

            <section className="py-6">
              <h2 className="font-serif text-xl text-[#2B2B2B]">How to use</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5C5553]">
                {product.usage}
              </p>
            </section>
          </div>
        </div>
      </div>

      {/* Related products */}
      <section className="mt-16 sm:mt-24 pt-12 border-t border-[#E5DCD9]">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-serif text-3xl text-[#2B2B2B]">You may also like</h2>
          <Link
            to="/shop"
            className="text-sm font-medium text-[#9D4E5F] underline underline-offset-4 hover:text-[#833D4C] whitespace-nowrap"
          >
            View all
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {relatedProducts.map((related) => (
            <ProductCard key={related.id} product={related} />
          ))}
        </div>
      </section>
    </div>
  );
}
