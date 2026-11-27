import Image from 'next/image';
import Link from 'next/link';
import { SiteHeader } from '@/components/site/site-header';
import { SiteFooter } from '@/components/site/site-footer';
import { Sparkles, ShieldCheck, Heart, Leaf, Award, CheckCircle2, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'About Us & Bamboo Craftsmanship | MAKE YOUR WISH',
  description: 'Discover how MAKE YOUR WISH creates genuine, 100% eco-friendly sky lanterns engineered for New Year midnight wish celebrations.',
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-[#FAF9F5] text-slate-900">
        {/* Hero Section */}
        <section className="relative isolate overflow-hidden bg-gradient-to-b from-amber-50/60 via-white to-[#FAF9F5] pt-16 pb-16 md:py-24 border-b border-slate-200">
          <div className="mx-auto max-w-5xl px-5 text-center lg:px-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-100/70 px-4 py-1 text-xs font-bold uppercase tracking-wider text-amber-900 mb-4 shadow-sm">
              <Sparkles className="size-3.5 text-amber-700" />
              The Art of Celestial Wishes
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl font-bold leading-tight text-slate-900">
              One Night. A Thousand Dreams.{' '}
              <span className="block text-amber-700">Pure Craftsmanship.</span>
            </h1>
            <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-600 max-w-3xl mx-auto">
              We started MAKE YOUR WISH with a simple conviction: when midnight strikes on 1st January, 
              writing your hopes into the universe should not be a cheap gimmick — it should be a reverent, breathtaking, and safe tradition.
            </p>
          </div>
        </section>

        {/* Brand Mission & Why We Are Different */}
        <section className="bg-white py-20 border-b border-slate-200">
          <div className="mx-auto max-w-7xl px-5 lg:px-10">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div className="relative aspect-[4/3] sm:aspect-square overflow-hidden rounded-3xl border border-slate-200 shadow-xl bg-slate-100">
                <Image
                  src="/images/product-2.png"
                  alt="Artisan crafting bamboo frame for sky lantern"
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white/95 p-5 shadow-lg border border-amber-200/80">
                  <p className="font-serif text-sm font-bold text-slate-900">Master Artisan Craft</p>
                  <p className="text-xs text-slate-600 mt-1">Each lantern passes 7 rigorous aerodynamic and flame-retardant safety checks before boxing.</p>
                </div>
              </div>

              <div className="space-y-6">
                <span className="text-xs tracking-[0.25em] text-amber-800 uppercase font-bold">Genuine Quality</span>
                <h2 className="font-serif text-3xl sm:text-5xl font-bold text-slate-900 leading-tight">
                  Why We Refuse to Sell Cheap Roadside Knock-offs
                </h2>
                <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                  Most sky lanterns sold online or in roadside stalls are manufactured with cheap industrial tissue paper, rusty metal wire rings that injure livestock and birds, and kerosene-soaked fuel pads that smoke excessively and drop burning fuel.
                </p>
                <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                  We spent two years engineering an eco-certified, flame-resistant flight lantern that delivers pure wonder without environmental compromise:
                </p>

                <div className="space-y-4 pt-2">
                  <div className="flex items-start gap-3.5">
                    <Leaf className="size-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-serif text-base font-bold text-slate-900">100% Wire-Free Bamboo Construction</h4>
                      <p className="text-xs text-slate-600 mt-0.5">We replaced metal wire with curved organic bamboo twine. Completely biodegradable and bird-safe.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <ShieldCheck className="size-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-serif text-base font-bold text-slate-900">Certified Flame Retardant Rice Paper</h4>
                      <p className="text-xs text-slate-600 mt-0.5">Treated under DIN 4102-B1 standards. The paper chars instead of bursting into flames even if tilted.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Award className="size-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-serif text-base font-bold text-slate-900">Non-Drip Organic Beeswax Fuel Cell</h4>
                      <p className="text-xs text-slate-600 mt-0.5">Burn time of 10 to 14 minutes with zero hot liquid dripping, lifting the lantern above cloud level before extinguishing.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The Wish Tradition */}
        <section className="bg-[#FAF9F5] py-20 border-b border-slate-200">
          <div className="mx-auto max-w-7xl px-5 lg:px-10">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-xs tracking-[0.25em] text-amber-800 uppercase font-bold">A Sacred Moment</span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-slate-900 mt-2">The Magic of Writing Your Wish</h2>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed sm:text-base">
                Psychological and ritual studies reveal that putting your dream into physical ink and watching it ascend changes your relationship with the year ahead.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              <div className="rounded-3xl border border-slate-200 bg-white p-8 flex flex-col justify-between shadow-sm">
                <div>
                  <span className="text-3xl font-serif font-extrabold text-amber-700">01</span>
                  <h3 className="font-serif text-xl font-bold text-slate-900 mt-4">Intention & Clarity</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mt-2">
                    Before the festivities reach high pitch, sit quietly with yourself or your loved ones. Choose one heartfelt promise or ambition for the New Year.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-bold text-amber-800">Written with metallic gold ink</div>
              </div>

              <div className="rounded-3xl border border-amber-300 bg-amber-50/70 p-8 flex flex-col justify-between shadow-md">
                <div>
                  <span className="text-3xl font-serif font-extrabold text-amber-700">02</span>
                  <h3 className="font-serif text-xl font-bold text-slate-900 mt-4">The Gentle Ascent</h3>
                  <p className="text-xs text-slate-700 leading-relaxed mt-2">
                    As the organic fuel expands the warm air inside the ivory chamber, hold the bamboo rim gently. When buoyancy pulls upward, let your fingers open together.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-amber-200/80 text-xs font-bold text-amber-800">10-14 minute flight illumination</div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-8 flex flex-col justify-between shadow-sm">
                <div>
                  <span className="text-3xl font-serif font-extrabold text-amber-700">03</span>
                  <h3 className="font-serif text-xl font-bold text-slate-900 mt-4">Letting Go & Trust</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mt-2">
                    Watch the golden dot rise through the midnight darkness until it mingles with the stars. Take a deep breath and step into 2027 renewed.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-bold text-amber-800">A lifetime memory for your family</div>
              </div>
            </div>
          </div>
        </section>

        {/* Flight Safety Pledge */}
        <section id="safety" className="bg-white py-20">
          <div className="mx-auto max-w-5xl px-5 lg:px-10">
            <div className="rounded-3xl border border-amber-300 bg-amber-50/60 p-8 sm:p-12 shadow-lg">
              <div className="flex items-center gap-3 text-amber-800">
                <ShieldCheck className="size-8 text-amber-700" />
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">Our Safe Release Pledge</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                We believe wonder and responsibility go hand in hand. Please follow our cardinal safety guidelines:
              </p>

              <div className="grid gap-4 sm:grid-cols-2 mt-6 text-xs text-slate-700">
                <div className="flex items-start gap-2.5 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                  <CheckCircle2 className="size-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Only release in wide open spaces: beaches, open fields, lakesides, or large rooftop terraces.</span>
                </div>
                <div className="flex items-start gap-2.5 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                  <CheckCircle2 className="size-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Never release within 8 km of an operational airport runway or near high-tension electric cables.</span>
                </div>
                <div className="flex items-start gap-2.5 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                  <CheckCircle2 className="size-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Only release when wind speed is under 8 km/h. If windy, save the lantern as an exquisite indoor keepsake.</span>
                </div>
                <div className="flex items-start gap-2.5 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                  <CheckCircle2 className="size-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Adult supervision is strictly mandatory for lighting and holding the fuel cell.</span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-xs text-slate-600">Have questions about your local area?</p>
                <Link
                  href="/#shop"
                  className="inline-flex items-center gap-2 rounded-full bg-amber-600 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-amber-700 transition-colors shadow-md"
                >
                  <span>Select Your Lantern</span>
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
