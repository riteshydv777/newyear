import { Feather, Flame, Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const steps = [
  {
    icon: Feather,
    step: 'Step 01',
    title: 'Write Your Dream',
    description:
      'Put one heartfelt hope, prayer, or resolution for 2027 onto the lantern wing canvas with our complimentary golden calligraphy ink.',
    badge: 'Golden Inscription',
  },
  {
    icon: Flame,
    step: 'Step 02',
    title: 'Warm & Ignite Gently',
    description:
      'Light the non-drip organic beeswax fuel cell while holding the curved bamboo rim steady. In 90 seconds, the warm air fills the ivory chamber.',
    badge: '100% Safe Fuel Cell',
  },
  {
    icon: Sparkles,
    step: 'Step 03',
    title: 'Release Into Midnight Sky',
    description:
      'Feel the buoyant pull upward, release your fingers together as midnight strikes, and watch your dream ascend toward the stars.',
    badge: '12-Minute Flight',
  },
];

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="bg-white py-20 lg:py-28 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center mb-16">
          <span className="text-xs tracking-[0.25em] text-amber-800 uppercase font-bold">The Celebration Ritual</span>
          <h2 id="experience-title" className="font-serif text-3xl sm:text-5xl font-bold text-slate-900 leading-tight">
            Three Moments. <span className="text-amber-700">One Magical Night.</span>
          </h2>
          <p className="text-sm text-slate-600">
            A meaningful, time-honored New Year tradition designed for families, couples, and dreamers.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((item) => (
            <div
              key={item.title}
              className="group rounded-3xl border border-slate-200 bg-[#FAF9F5] p-8 shadow-sm hover:shadow-xl hover:border-amber-400 hover:bg-white transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="flex size-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 border border-amber-200 shadow-sm group-hover:scale-110 transition-transform">
                    <item.icon className="size-6" />
                  </span>
                  <span className="rounded-full bg-white border border-slate-200 px-3 py-1 text-xs font-bold text-slate-600">
                    {item.step}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">{item.description}</p>
              </div>

              <div className="pt-4 border-t border-slate-200/60 flex items-center justify-between text-xs font-bold text-amber-800">
                <span>{item.badge}</span>
                <span className="text-amber-600 group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          ))}
        </div>

        {/* Mid-page Buy CTA */}
        <div className="mt-14 text-center">
          <a
            href="#shop"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-600 to-amber-500 px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-amber-500/25 hover:brightness-110 active:scale-95 transition-all"
          >
            <Flame className="size-4 fill-white" />
            <span>Select Your Lantern Edition To Begin</span>
            <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
