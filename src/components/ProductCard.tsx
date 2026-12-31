import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { formatPrice } from '../config';
import { useCart } from '../context/CartContext';
import type { Product } from '../data/products';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();

  return (
    <article className="group flex flex-col h-full">
      <Link
        to={`/product/${product.id}`}
        className="block overflow-hidden rounded-xl bg-[#F5EEEC] aspect-square focus-visible:outline-offset-4"
        aria-label={`View ${product.name}`}
      >
        <SafeImage
          src={product.image}
          alt={product.imageAlt}
          loading="lazy"
          fallbackLabel={product.name}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-col flex-1 pt-4">
        <div className="flex items-center gap-1.5 text-xs text-[#5C5553]">
          <span>{product.category}</span>
          <span aria-hidden="true">·</span>
          <span>{product.size}</span>
        </div>

        <h3 className="mt-1.5 font-serif text-lg leading-snug text-[#2B2B2B]">
          <Link
            to={`/product/${product.id}`}
            className="hover:text-[#9D4E5F] transition-colors rounded-sm"
          >
            {product.name}
          </Link>
        </h3>

        <p className="mt-1.5 text-sm leading-relaxed text-[#5C5553] line-clamp-2">
          {product.shortDescription}
        </p>

        <div className="mt-auto pt-4 flex items-center justify-between gap-3">
          <span className="text-[15px] font-medium text-[#2B2B2B] tabular-nums">
            {formatPrice(product.price)}
          </span>
          <button
            type="button"
            onClick={() => addItem(product.id, 1)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#9D4E5F] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#833D4C] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer min-h-[38px]"
            aria-label={`Add ${product.name} to cart`}
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Add to cart</span>
          </button>
        </div>
      </div>
    </article>
  );
}
