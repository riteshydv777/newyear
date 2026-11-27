import Link from 'next/link';
import { SiteHeader } from '@/components/site/site-header';
import { SiteFooter } from '@/components/site/site-footer';
import { Shield, Sparkles } from 'lucide-react';

export const metadata = {
  title: 'Terms & Conditions | MAKE YOUR WISH',
  description: 'Terms of sale, flight guidelines, shipping deadlines, and policies for MAKE YOUR WISH sky lantern orders.',
};

export default function TermsPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-[#FAF9F5] text-slate-900 py-16 px-5 lg:px-10">
        <div className="mx-auto max-w-4xl bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-sm">
          <div className="mb-10 border-b border-slate-100 pb-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3.5 py-1 text-xs text-amber-900 font-bold mb-3">
              <Shield className="size-3.5 text-amber-700" />
              Legal & Trust
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">Terms and Conditions</h1>
            <p className="mt-2 text-xs text-slate-500">
              Last updated: November 2026 • Valid for New Year Celebration Orders
            </p>
          </div>

          <div className="space-y-8 text-sm leading-relaxed text-slate-700">
            <section className="space-y-2">
              <h2 className="font-serif text-xl font-bold text-amber-900">1. Acceptance of Terms</h2>
              <p>
                By accessing, browsing, or purchasing from MAKE YOUR WISH (&ldquo;the Company&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;), you acknowledge and agree to be bound by these Terms and Conditions. If you do not agree to all terms stated herein, you must refrain from ordering products.
              </p>
            </section>

            <section className="space-y-2" id="shipping">
              <h2 className="font-serif text-xl font-bold text-amber-900">2. Orders, Payment & Guaranteed Pre-New Year Delivery</h2>
              <p>
                All prices are listed in Indian Rupees (INR) and are inclusive of applicable goods and services taxes. 
                We accept UPI, Credit/Debit cards, Net Banking, and Cash on Delivery (COD) for eligible pincodes across India.
              </p>
              <p>
                <strong>Pre-New Year Delivery Guarantee:</strong> All orders placed on or before 28th December 2026 are dispatched via priority express air couriers (BlueDart, Delhivery, DTDC) with guaranteed delivery before 31st December 2026. Tracking links are provided via SMS, WhatsApp, and your user dashboard upon dispatch.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-serif text-xl font-bold text-amber-900">3. Custom Wish Inscription Service</h2>
              <p>
                As part of your purchase, you may submit a custom wish, prayer, or resolution to be inscribed in calligraphy or gold metallic lettering onto the lantern canvas.
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-600">
                <li>Wishes must not contain defamatory, abusive, hateful, or unlawful statements. We reserve the right to decline inscriptional text that violates public decency.</li>
                <li>Your submitted wishes are treated as strictly confidential and will never be published without explicit customer permission.</li>
                <li>Once an order moves to &ldquo;Inscribing Wish&rdquo; status in the workshop, text alterations cannot be guaranteed.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="font-serif text-xl font-bold text-amber-900">4. Safe Handling, Local Laws & Release Regulations</h2>
              <p>
                MAKE YOUR WISH lanterns are 100% biodegradable and manufactured with certified flame-retardant rice paper conforming to DIN 4102-B1 standards. However, sky lanterns contain an active thermal fuel cell and must be operated responsibly:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-600">
                <li>Release is permitted only in broad open outdoors: coastal beaches, lakes, wide meadows, or clear unobstructed rooftops.</li>
                <li><strong>Prohibited Zones:</strong> Do not release lanterns within 8 kilometres of active civilian/military airports, near petrol pumps, chemical storage, dry forest brush, or overhead electric transmission cables.</li>
                <li><strong>Local Jurisdiction:</strong> The purchaser is solely responsible for verifying local municipal and fire safety bylaws regarding open-flame lantern release in their district. Where release is prohibited by local decree, the lantern makes an extraordinary illuminated indoor centerpiece or decorative keepsake.</li>
                <li><strong>Adult Operation:</strong> Igniting and holding the fuel cell requires adult supervision at all times. Keep out of reach of unattended children.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="font-serif text-xl font-bold text-amber-900">5. Damaged Transit, Replacement & Cancellation</h2>
              <p>
                Every lantern is packaged in protective rigid kraft boxes to prevent tears during transit.
              </p>
              <p>
                In the rare event that your package arrives visibly damaged or torn, please notify our team within 48 hours of receipt at <code className="text-amber-700 bg-amber-50 px-1 py-0.5 rounded">care@makeyourwish.com</code> along with a photo. We will immediately dispatch an express overnight replacement at zero cost, or provide a 100% full refund.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-serif text-xl font-bold text-amber-900">6. Limitation of Liability</h2>
              <p>
                To the fullest extent permitted by law, MAKE YOUR WISH shall not be liable for any indirect, incidental, or consequential damages resulting from improper ignition, negligence, wind gusts exceeding recommended speeds, or failure to heed safety instructions. Our maximum liability is strictly limited to the purchase price paid for the product.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-serif text-xl font-bold text-amber-900">7. Contact & Grievance Redressal</h2>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700">
                Grievance Officer, MAKE YOUR WISH<br />
                Heritage Craft Pavilion, MG Road, Bengaluru, Karnataka 560001<br />
                Email: care@makeyourwish.com • Helpline: +91 98765 43210
              </div>
            </section>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
