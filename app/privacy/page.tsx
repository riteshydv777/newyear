import Link from 'next/link';
import { SiteHeader } from '@/components/site/site-header';
import { SiteFooter } from '@/components/site/site-footer';
import { ShieldCheck, Lock, Heart } from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy | MAKE YOUR WISH',
  description: 'How MAKE YOUR WISH safeguards your personal data, payment security, and sacred custom wishes.',
};

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-[#FAF9F5] text-slate-900 py-16 px-5 lg:px-10">
        <div className="mx-auto max-w-4xl bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-sm">
          <div className="mb-10 border-b border-slate-100 pb-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-3.5 py-1 text-xs text-emerald-800 font-bold mb-3">
              <ShieldCheck className="size-3.5 text-emerald-600" />
              Your Privacy Matters
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">Privacy Policy</h1>
            <p className="mt-2 text-xs text-slate-500">
              Effective Date: November 2026 • Compliant with Indian Digital Personal Data Protection (DPDP) Standards
            </p>
          </div>

          <div className="space-y-8 text-sm leading-relaxed text-slate-700">
            <div className="rounded-2xl border border-amber-300 bg-amber-50/70 p-6 flex items-start gap-4">
              <Heart className="size-6 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <h2 className="font-serif text-base font-bold text-amber-950">The Sacred Wish Confidentiality Pledge</h2>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  We believe that what you write on your sky lantern is an intimate, personal communication between you, your loved ones, and the universe. We pledge that your inscribed text is never made public, indexed by search engines, or sold to third parties. Only the assigned workshop calligraphy artisan reads your words solely to inscribe them accurately.
                </p>
              </div>
            </div>

            <section className="space-y-2">
              <h2 className="font-serif text-xl font-bold text-amber-900">1. Information We Collect</h2>
              <p>When you create an account or place an order, we collect:</p>
              <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600">
                <li><strong>Identity Data:</strong> Full name, telephone/WhatsApp contact number.</li>
                <li><strong>Delivery Data:</strong> Shipping street address, city, state, postal pincode.</li>
                <li><strong>Account Credentials:</strong> Email address and cryptographically hashed passwords (using bcrypt). We never store plaintext passwords.</li>
                <li><strong>Order Customizations:</strong> Your selected wish text, wish theme category, and optional sender signatures.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="font-serif text-xl font-bold text-amber-900">2. How We Use Your Information</h2>
              <p>We use your information solely to:</p>
              <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600">
                <li>Craft, inscribe, box, and safely dispatch your sky lanterns.</li>
                <li>Send automated order confirmations and SMS/WhatsApp live courier tracking alerts.</li>
                <li>Maintain your order history so you can view past wishes and lantern shipments.</li>
                <li>Prevent fraudulent transactions and secure account logins.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="font-serif text-xl font-bold text-amber-900">3. Payment Security & Encryption</h2>
              <p>
                We do not collect or store full credit card numbers or banking PINs on our servers. All digital transactions are processed through certified PCI-DSS Level 1 compliant gateways (UPI, NetBanking, Razorpay, or Stripe).
              </p>
              <p>
                All data transmission between your browser and our servers is encrypted using 256-bit Transport Layer Security (TLS/SSL).
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-serif text-xl font-bold text-amber-900">4. Sharing With Trusted Service Providers</h2>
              <p>
                We only share essential shipping data with verified express courier partners (e.g. BlueDart, Delhivery) strictly to complete door-to-door delivery. Couriers receive only your name, delivery address, and phone number for delivery coordination.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-serif text-xl font-bold text-amber-900">5. Cookies and Local Storage</h2>
              <p>
                We use secure, essential cookies to keep you signed in to your account, and local storage to preserve items and wishes in your celebration bag as you browse the site. We do not use third-party tracking or intrusive advertising cookies.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-serif text-xl font-bold text-amber-900">6. Contact the Data Protection Officer</h2>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700">
                Data Protection Officer, MAKE YOUR WISH<br />
                Heritage Craft Pavilion, MG Road, Bengaluru, Karnataka 560001<br />
                Email: privacy@makeyourwish.com
              </div>
            </section>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
