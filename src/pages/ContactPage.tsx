import { Clock, Mail, MessageCircle } from 'lucide-react';
import { STORE_CONFIG, buildWhatsAppChatUrl } from '../config';
import { FAQS } from '../data/products';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function ContactPage() {
  useDocumentTitle(
    'Contact',
    `Reach ${STORE_CONFIG.brandName} on WhatsApp or email, view business hours, and read frequently asked questions.`
  );

  const whatsappUrl = buildWhatsAppChatUrl(
    `Hello ${STORE_CONFIG.brandName}, I have a question before placing my order.`
  );

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-8">
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-wider text-[#9D4E5F] uppercase">
          Contact &amp; FAQ
        </p>
        <h1 className="mt-3 font-serif text-4xl sm:text-5xl text-[#2B2B2B]">
          We are easy to reach.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#5C5553]">
          Message us directly on WhatsApp or send an email—no contact forms or automated tickets. We reply personally during business hours.
        </p>
      </div>

      {/* Direct channels & hours */}
      <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <section className="rounded-2xl bg-[#F1DEDB]/65 p-6 sm:p-7 flex flex-col">
          <div className="flex items-center gap-2.5 text-[#9D4E5F]">
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            <h2 className="font-serif text-2xl text-[#2B2B2B]">WhatsApp</h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[#5C5553]">
            Fastest way to place an order, check availability, or ask about a product.
          </p>
          <p className="mt-4 text-sm font-medium text-[#2B2B2B] tabular-nums">
            {STORE_CONFIG.whatsappDisplay}
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center justify-center rounded-lg bg-[#9D4E5F] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#833D4C] transition-colors min-h-[42px] w-fit"
          >
            Chat on WhatsApp
          </a>
        </section>

        <section className="rounded-2xl bg-white border border-[#E5DCD9] p-6 sm:p-7 flex flex-col">
          <div className="flex items-center gap-2.5 text-[#9D4E5F]">
            <Mail className="w-5 h-5" aria-hidden="true" />
            <h2 className="font-serif text-2xl text-[#2B2B2B]">Email</h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[#5C5553]">
            Helpful for detailed enquiries, gifting lists, or general questions.
          </p>
          <p className="mt-4 text-sm font-medium text-[#2B2B2B] break-all">
            {STORE_CONFIG.email}
          </p>
          <a
            href={`mailto:${STORE_CONFIG.email}`}
            className="mt-6 inline-flex items-center justify-center rounded-lg border border-[#2B2B2B]/20 px-5 py-2.5 text-sm font-medium text-[#2B2B2B] hover:border-[#9D4E5F] hover:text-[#9D4E5F] transition-colors min-h-[42px] w-fit"
          >
            Send an email
          </a>
        </section>

        <section className="rounded-2xl bg-white border border-[#E5DCD9] p-6 sm:p-7 flex flex-col">
          <div className="flex items-center gap-2.5 text-[#9D4E5F]">
            <Clock className="w-5 h-5" aria-hidden="true" />
            <h2 className="font-serif text-2xl text-[#2B2B2B]">Business hours</h2>
          </div>
          <dl className="mt-4 space-y-2.5 text-sm">
            {STORE_CONFIG.businessHours.map((entry) => (
              <div key={entry.days} className="flex flex-col">
                <dt className="font-medium text-[#2B2B2B]">{entry.days}</dt>
                <dd className="text-[#5C5553] tabular-nums">{entry.hours}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs text-[#5C5553]">
            {STORE_CONFIG.locationNote}
          </p>
        </section>
      </div>

      {/* FAQ section */}
      <section className="mt-16 sm:mt-20 pt-12 border-t border-[#E5DCD9] max-w-3xl">
        <h2 className="font-serif text-3xl sm:text-4xl text-[#2B2B2B]">
          Frequently asked questions
        </h2>

        <div className="mt-8 divide-y divide-[#E5DCD9] border-t border-b border-[#E5DCD9]">
          {FAQS.map((item) => (
            <details key={item.question} className="group py-5">
              <summary className="flex cursor-pointer items-center justify-between gap-4 font-serif text-lg sm:text-xl text-[#2B2B2B] list-none hover:text-[#9D4E5F] transition-colors">
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className="text-[#9D4E5F] font-sans text-xl leading-none transition-transform duration-200 group-open:rotate-45 shrink-0"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#5C5553] pr-6">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
