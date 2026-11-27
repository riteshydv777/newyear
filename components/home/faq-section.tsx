'use client';

import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQS = [
  {
    q: 'How does the custom wish calligraphy inscription work?',
    a: 'When you select your sky lantern and proceed to checkout, you can write your personal New Year prayer, dream, or resolution (up to 350 characters) and choose your blessing theme. Before boxing, our workshop artisans hand-inscribe your words in metallic golden ink onto the lantern wing canvas. You can also view a live preview on your screen!',
  },
  {
    q: 'Is it legal and safe to release sky lanterns in India?',
    a: 'Yes, when done responsibly in accordance with local regulations! Unlike hazardous roadside lanterns that use dangerous metal wires, MAKE YOUR WISH lanterns are 100% wire-free, made purely of natural curved bamboo and certified DIN 4102-B1 flame-retardant rice paper. Always release in wide open spaces (beaches, open fields, lakesides) away from airports and high-tension cables.',
  },
  {
    q: 'Will my order definitely arrive before 31st December 2026?',
    a: 'Absolutely. We partner exclusively with priority express air courier networks (BlueDart Air, Delhivery Direct, DTDC Express). Orders placed on or before 28th December have a 100% money-back arrival guarantee before New Year Eve. You will receive an SMS and WhatsApp tracking link as soon as your box is dispatched.',
  },
  {
    q: 'What if it is windy or raining on New Year’s Eve?',
    a: 'Sky lanterns require calm weather (wind speed under 8 km/h). If weather conditions are unfavourable on midnight of Dec 31, our lanterns make an exquisite golden-illuminated decorative keepsake or ambient lighting piece for your living room, or you can release it during the first auspicious full moon of the New Year!',
  },
  {
    q: 'What happens if a lantern arrives damaged in transit?',
    a: 'Every lantern is sealed in a heavy-gauge rigid midnight gift box. If your package arrives damaged in transit, simply message us on WhatsApp or email care@makeyourwish.com within 48 hours and we will ship an immediate priority replacement or process a 100% refund.',
  },
];

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faqs" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-5 lg:px-10">
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-100/60 px-4 py-1 text-xs font-bold uppercase tracking-wider text-amber-900 mb-3">
            <HelpCircle className="size-3.5 text-amber-700" />
            Frequently Asked Questions
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-slate-900">
            Clear, Honest <span className="text-amber-700">Answers</span>
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-600">
            Everything you need to know about safety, flight, delivery, and personal wish inscriptions.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 bg-[#FAF9F5] overflow-hidden transition-all shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                >
                  <span className="font-serif text-base sm:text-lg font-bold text-slate-900 pr-4">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`size-5 text-amber-600 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-xs sm:text-sm leading-relaxed text-slate-600 border-t border-slate-200/60 animate-in fade-in duration-150">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
