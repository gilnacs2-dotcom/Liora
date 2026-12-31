import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { STORE_CONFIG, formatPrice } from '../config';
import { buildOrderMessage, useCart } from '../context/CartContext';
import { SafeImage } from '../components/SafeImage';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function CartPage() {
  useDocumentTitle(
    'Your Cart',
    `Review your selected ${STORE_CONFIG.brandName} items and send your order directly on WhatsApp.`
  );

  const {
    detailedItems,
    itemCount,
    subtotal,
    updateQuantity,
    removeItem,
    clearCart,
    whatsappOrderUrl,
  } = useCart();

  const isEmpty = detailedItems.length === 0;
  const orderMessagePreview = isEmpty ? '' : buildOrderMessage(detailedItems, subtotal);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-8">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-6 border-b border-[#E5DCD9]">
        <div>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#2B2B2B]">
            Your cart
          </h1>
          <p className="mt-2 text-sm text-[#5C5553] tabular-nums">
            {isEmpty
              ? 'No items yet'
              : `${itemCount} ${itemCount === 1 ? 'item' : 'items'} ready to order on WhatsApp`}
          </p>
        </div>

        {!isEmpty && (
          <button
            type="button"
            onClick={clearCart}
            className="text-sm text-[#5C5553] underline underline-offset-4 hover:text-[#9D4E5F] transition-colors w-fit cursor-pointer"
          >
            Clear cart
          </button>
        )}
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Cart items list */}
        <div className="lg:col-span-7">
          {isEmpty ? (
            <div className="rounded-2xl bg-[#F1DEDB]/55 px-6 py-16 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FAF7F5] text-[#9D4E5F]">
                <ShoppingBag className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-serif text-2xl text-[#2B2B2B]">
                Your cart is empty
              </h2>
              <p className="mt-2 text-sm text-[#5C5553] max-w-sm mx-auto">
                Add any skincare, makeup, haircare, or body care items to prepare your WhatsApp order message.
              </p>
              <Link
                to="/shop"
                className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#9D4E5F] px-6 py-3 text-sm font-medium text-white hover:bg-[#833D4C] transition-colors min-h-[44px]"
              >
                <span>Browse products</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#E5DCD9] border-b border-[#E5DCD9]">
              {detailedItems.map(({ product, quantity, lineTotal }) => (
                <li key={product.id} className="py-6 flex gap-4 sm:gap-6">
                  <Link
                    to={`/product/${product.id}`}
                    className="h-24 w-24 sm:h-28 sm:w-28 shrink-0 overflow-hidden rounded-xl bg-[#F5EEEC]"
                  >
                    <SafeImage
                      src={product.image}
                      alt={product.imageAlt}
                      loading="lazy"
                      fallbackLabel={product.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="text-xs text-[#5C5553]">
                          {product.category} · {product.size}
                        </p>
                        <h2 className="mt-1 font-serif text-lg sm:text-xl text-[#2B2B2B]">
                          <Link
                            to={`/product/${product.id}`}
                            className="hover:text-[#9D4E5F] transition-colors"
                          >
                            {product.name}
                          </Link>
                        </h2>
                        <p className="mt-1 text-xs text-[#5C5553] tabular-nums">
                          {formatPrice(product.price)} each
                        </p>
                      </div>

                      <p className="text-base font-medium text-[#2B2B2B] tabular-nums shrink-0">
                        {formatPrice(lineTotal)}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="inline-flex items-center rounded-lg border border-[#DCD0CC] bg-white">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          aria-label={`Decrease quantity of ${product.name}`}
                          className="p-2 text-[#2B2B2B] hover:bg-[#F5EEEC] rounded-l-lg transition-colors cursor-pointer min-h-[38px] min-w-[38px] flex items-center justify-center"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span
                          className="w-10 text-center text-sm font-medium text-[#2B2B2B] tabular-nums"
                          aria-label={`Quantity of ${product.name}: ${quantity}`}
                        >
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          disabled={quantity >= 99}
                          aria-label={`Increase quantity of ${product.name}`}
                          className="p-2 text-[#2B2B2B] hover:bg-[#F5EEEC] disabled:opacity-40 rounded-r-lg transition-colors cursor-pointer min-h-[38px] min-w-[38px] flex items-center justify-center"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C5553] hover:text-[#9D4E5F] transition-colors cursor-pointer py-1.5"
                        aria-label={`Remove ${product.name} from cart`}
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {!isEmpty && (
            <div className="mt-6">
              <Link
                to="/shop"
                className="text-sm font-medium text-[#9D4E5F] underline underline-offset-4 hover:text-[#833D4C]"
              >
                Continue shopping
              </Link>
            </div>
          )}
        </div>

        {/* Order summary & WhatsApp checkout */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24 rounded-2xl bg-[#F1DEDB]/65 p-6 sm:p-8">
          <h2 className="font-serif text-2xl text-[#2B2B2B]">Order summary</h2>

          <dl className="mt-6 space-y-3 text-sm border-b border-[#2B2B2B]/12 pb-5">
            <div className="flex items-center justify-between gap-4">
              <dt className="text-[#5C5553]">Items</dt>
              <dd className="font-medium text-[#2B2B2B] tabular-nums">{itemCount}</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-[#5C5553]">Subtotal</dt>
              <dd className="text-lg font-semibold text-[#2B2B2B] tabular-nums">
                {formatPrice(subtotal)}
              </dd>
            </div>
          </dl>

          <p className="mt-4 text-xs leading-relaxed text-[#5C5553]">
            There is no online payment on this site. Delivery charges, if any, and order confirmation happen directly in your WhatsApp chat with us.
          </p>

          <div className="mt-6">
            {isEmpty ? (
              <button
                type="button"
                disabled
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#9D4E5F] px-6 py-3.5 text-sm font-medium text-white opacity-45 cursor-not-allowed min-h-[48px]"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Order on WhatsApp</span>
              </button>
            ) : (
              <a
                href={whatsappOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#9D4E5F] px-6 py-3.5 text-sm font-medium text-white hover:bg-[#833D4C] transition-colors min-h-[48px]"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Order on WhatsApp</span>
              </a>
            )}
          </div>

          {!isEmpty && (
            <details className="mt-5 text-xs text-[#5C5553]">
              <summary className="cursor-pointer font-medium text-[#2B2B2B] hover:text-[#9D4E5F] select-none py-1">
                Preview WhatsApp message
              </summary>
              <pre className="mt-2 whitespace-pre-wrap break-words rounded-lg bg-[#FAF7F5] p-3 font-sans text-xs leading-relaxed text-[#2B2B2B] border border-[#E5DCD9]">
                {orderMessagePreview}
              </pre>
            </details>
          )}
        </aside>
      </div>
    </div>
  );
}
