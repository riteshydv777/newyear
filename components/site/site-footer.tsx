import Link from 'next/link';
import { ShieldCheck, Phone, Mail, MapPin, Heart, Sparkles, Truck, Lock, Leaf } from 'lucide-react';

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 text-slate-700">
      {/* 4 Trust Highlights Strip */}
      <div className="border-b border-slate-200 bg-white py-8">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center gap-1.5">
              <span className="flex size-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                🌿
              </span>
              <h4 className="font-serif text-xs font-bold text-slate-900">100% Wire-Free Bamboo</h4>
              <p className="text-[0.7rem] text-slate-500 max-w-[180px]">Biodegradable and bird-safe flight.</p>
            </div>

            <div className="flex flex-col items-center gap-1.5">
              <span className="flex size-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                🛡️
              </span>
              <h4 className="font-serif text-xs font-bold text-slate-900">DIN 4102-B1 Certified</h4>
              <p className="text-[0.7rem] text-slate-500 max-w-[180px]">Flame-retardant safety rice paper.</p>
            </div>

            <div className="flex flex-col items-center gap-1.5">
              <span className="flex size-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                ✍️
              </span>
              <h4 className="font-serif text-xs font-bold text-slate-900">Free Gold Inscription</h4>
              <p className="text-[0.7rem] text-slate-500 max-w-[180px]">Personal dream hand-inscribed by artists.</p>
            </div>

            <div className="flex flex-col items-center gap-1.5">
              <span className="flex size-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                🚀
              </span>
              <h4 className="font-serif text-xs font-bold text-slate-900">Pre-Dec 31 Arrival</h4>
              <p className="text-[0.7rem] text-slate-500 max-w-[180px]">Priority air courier across India.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-4 lg:px-10 text-xs">
        {/* Brand info */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <span className="size-6 rounded-full bg-amber-500/20 text-amber-700 flex items-center justify-center text-xs">
              ✨
            </span>
            <span className="font-serif text-lg font-bold text-slate-900">MAKE YOUR WISH</span>
          </div>
          <p className="font-serif text-xs text-amber-800 italic">One Night. A Thousand Dreams.</p>
          <p className="text-slate-500 leading-relaxed text-[0.75rem]">
            India’s certified artisan sky lantern brand. Engineered for safe, unforgettable New Year midnight wish release traditions.
          </p>
          <div className="mt-2 text-[0.7rem] text-emerald-700 flex items-center gap-1.5 font-medium">
            <ShieldCheck className="size-4 text-emerald-600" />
            <span>Verified Merchant • 100% Damage Insurance</span>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-2.5">
          <h3 className="text-xs tracking-wider text-slate-900 uppercase font-bold">Quick Links</h3>
          <ul className="flex flex-col gap-2 text-slate-600">
            <li>
              <Link href="/#shop" className="hover:text-amber-700 transition-colors">
                Celestial Sky Lanterns
              </Link>
            </li>
            <li>
              <Link href="/#trust" className="hover:text-amber-700 transition-colors">
                Why We Are Safe (Comparison)
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-amber-700 transition-colors">
                About Us & Bamboo Craft
              </Link>
            </li>
            <li>
              <Link href="/#reviews" className="hover:text-amber-700 transition-colors">
                Customer Testimonials
              </Link>
            </li>
            <li>
              <Link href="/orders" className="hover:text-amber-700 transition-colors">
                My Orders & Wishes
              </Link>
            </li>
            <li>
              <Link href="/track" className="hover:text-amber-700 transition-colors font-semibold text-amber-800">
                Track My Order Live
              </Link>
            </li>
          </ul>
        </div>

        {/* Policies */}
        <div className="flex flex-col gap-2.5">
          <h3 className="text-xs tracking-wider text-slate-900 uppercase font-bold">Legal & Policies</h3>
          <ul className="flex flex-col gap-2 text-slate-600">
            <li>
              <Link href="/terms" className="hover:text-amber-700 transition-colors">
                Terms & Conditions
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-amber-700 transition-colors">
                Privacy & Confidentiality Policy
              </Link>
            </li>
            <li>
              <Link href="/terms#shipping" className="hover:text-amber-700 transition-colors">
                Guaranteed Delivery Policy
              </Link>
            </li>
            <li>
              <Link href="/about#safety" className="hover:text-amber-700 transition-colors">
                Flight Safety & Cardinal Rules
              </Link>
            </li>
            <li>
              <Link href="/login" className="hover:text-amber-700 transition-colors">
                Customer Account Sign In
              </Link>
            </li>
            <li>
              <Link href="/delivery" className="hover:text-blue-700 transition-colors font-semibold">
                Delivery Partner Login
              </Link>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div className="flex flex-col gap-2.5">
          <h3 className="text-xs tracking-wider text-slate-900 uppercase font-bold">Concierge Support</h3>
          <p className="text-slate-500 text-[0.75rem] leading-relaxed">
            Questions on inscribing your wish or checking express pin-code delivery?
          </p>
          <ul className="flex flex-col gap-2 text-slate-700 pt-1">
            <li className="flex items-center gap-2">
              <Phone className="size-3.5 text-amber-600" />
              <span>+91 98765 43210 (10 AM - 9 PM)</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="size-3.5 text-amber-600" />
              <span>care@makeyourwish.com</span>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="size-3.5 text-amber-600 shrink-0 mt-0.5" />
              <span>MG Road, Bengaluru, Karnataka 560001</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-200 bg-white py-5 px-5">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 lg:px-10">
          <p>© {new Date().getFullYear()} MAKE YOUR WISH. All rights reserved.</p>
          <p className="flex items-center gap-1 text-slate-600">
            Handcrafted for unforgettable New Year moments <Heart className="size-3 text-red-500 fill-red-500" />
          </p>
        </div>
      </div>
    </footer>
  );
}
