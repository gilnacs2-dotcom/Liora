import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { STORE_CONFIG } from '../config';
import { BRAND_PROMISES, CATEGORIES, PRODUCTS, SITE_MEDIA } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function HomePage() {
  useDocumentTitle(
    undefined,
    `Explore calm everyday skincare, makeup, haircare, and body care at ${STORE_CONFIG.brandName}. Add items to your cart and order on WhatsApp.`
  );

  const bestSellers = PRODUCTS.filter((product) => product.featured);

  return (
    <div>
      {/* 1. Hero banner */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 lg:pt-14 pb-12 sm:pb-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-wider text-[#9D4E5F] uppercase">
              Everyday beauty essentials
            </p>
            <h1 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.12] text-[#2B2B2B] tracking-tight">
              Quiet routines, made simple.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#5C5553] max-w-md">
              A small collection of skincare, makeup, haircare, and body care designed to feel gentle on skin and easy to order straight on WhatsApp.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-lg bg-[#9D4E5F] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#833D4C] min-h-[44px] whitespace-nowrap"
              >
                <span>Shop collection</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center text-sm font-medium text-[#2B2B2B] underline underline-offset-4 decoration-[#D4C3BF] hover:decoration-[#9D4E5F] hover:text-[#9D4E5F] transition-colors min-h-[44px] whitespace-nowrap"
              >
                Our story
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 overflow-hidden rounded-2xl bg-[#F1DEDB] aspect-[4/3] lg:aspect-auto lg:min-h-[440px]">
            <SafeImage
              src={SITE_MEDIA.hero}
              alt={SITE_MEDIA.heroAlt}
              loading="eager"
              fallbackLabel={STORE_CONFIG.brandName}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. Shop by category */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-t border-[#E5DCD9]">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#2B2B2B]">
              Shop by category
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#5C5553]">
              Start with the step your routine needs most.
            </p>
          </div>
          <Link
            to="/shop"
            className="text-sm font-medium text-[#9D4E5F] hover:text-[#833D4C] transition-colors whitespace-nowrap shrink-0 underline underline-offset-4"
          >
            View all 12 products
          </Link>
        </div>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((category) => (
            <Link
              key={category.name}
              to={`/shop?category=${encodeURIComponent(category.name)}`}
              className="group flex flex-col rounded-xl focus-visible:outline-offset-4"
            >
              <div className="overflow-hidden rounded-xl bg-[#F5EEEC] aspect-square">
                <SafeImage
                  src={category.image}
                  alt={category.imageAlt}
                  loading="lazy"
                  fallbackLabel={category.name}
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <h3 className="mt-4 font-serif text-xl text-[#2B2B2B] group-hover:text-[#9D4E5F] transition-colors">
                {category.name}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#5C5553]">
                {category.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Best sellers */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-t border-[#E5DCD9]">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#2B2B2B]">
              Best sellers
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#5C5553]">
              One everyday staple from each category.
            </p>
          </div>
          <Link
            to="/shop"
            className="text-sm font-medium text-[#9D4E5F] hover:text-[#833D4C] transition-colors whitespace-nowrap shrink-0 underline underline-offset-4"
          >
            Browse the full shop
          </Link>
        </div>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. Three brand promises */}
      <section className="bg-[#F1DEDB] mt-8 sm:mt-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="max-w-xl">
            <h2 className="font-serif text-3xl sm:text-4xl text-[#2B2B2B]">
              How we keep things straightforward
            </h2>
          </div>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {BRAND_PROMISES.map((promise) => (
              <div key={promise.number} className="pt-5 border-t border-[#2B2B2B]/15">
                <p className="text-xs font-medium text-[#9D4E5F] tabular-nums">
                  {promise.number}
                </p>
                <h3 className="mt-2 font-serif text-2xl text-[#2B2B2B]">
                  {promise.title}
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#453E3D]">
                  {promise.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
