import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { STORE_CONFIG } from '../config';
import { BRAND_PROMISES, SITE_MEDIA } from '../data/products';
import { SafeImage } from '../components/SafeImage';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function AboutPage() {
  useDocumentTitle(
    'About',
    `Learn about ${STORE_CONFIG.brandName} and our simple approach to everyday skincare, makeup, haircare, and body care.`
  );

  return (
    <div>
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-12 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-wider text-[#9D4E5F] uppercase">
              About {STORE_CONFIG.brandName}
            </p>
            <h1 className="mt-3 font-serif text-4xl sm:text-5xl leading-[1.14] text-[#2B2B2B]">
              Fewer bottles, clearer choices.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#5C5553]">
              We started {STORE_CONFIG.brandName} with a simple idea: daily care should feel calm, uncluttered, and easy to understand. Instead of dozens of overlapping formulas, we keep a small shelf of twelve dependable staples.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#5C5553]">
              Every product page lists its full ingredients, pack size, and plain-language directions so you always know what you are picking up before you send an order.
            </p>
          </div>

          <div className="lg:col-span-7 overflow-hidden rounded-2xl bg-[#F1DEDB] aspect-[4/3] lg:aspect-auto lg:min-h-[420px]">
            <SafeImage
              src={SITE_MEDIA.about}
              alt={SITE_MEDIA.aboutAlt}
              loading="eager"
              fallbackLabel={STORE_CONFIG.brandName}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#F1DEDB]/65">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <h2 className="font-serif text-3xl sm:text-4xl text-[#2B2B2B]">
            What guides our store
          </h2>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {BRAND_PROMISES.map((item) => (
              <div key={item.number} className="pt-5 border-t border-[#2B2B2B]/15">
                <p className="text-xs font-medium text-[#9D4E5F] tabular-nums">
                  {item.number}
                </p>
                <h3 className="mt-2 font-serif text-2xl text-[#2B2B2B]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#453E3D]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-8">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl sm:text-4xl text-[#2B2B2B]">
            Why we take orders on WhatsApp
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#5C5553]">
            Ordering over chat keeps things personal and simple. There is no account to create and no payment gateway to navigate. You can confirm delivery dates, ask about textures or pack sizes, and adjust your order with a real reply before anything leaves our shelf.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-lg bg-[#9D4E5F] px-6 py-3 text-sm font-medium text-white hover:bg-[#833D4C] transition-colors min-h-[44px]"
            >
              <span>Explore the collection</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center text-sm font-medium text-[#2B2B2B] underline underline-offset-4 decoration-[#D4C3BF] hover:decoration-[#9D4E5F] hover:text-[#9D4E5F] transition-colors min-h-[44px]"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
