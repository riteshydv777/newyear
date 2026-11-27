'use client';

import { useState } from 'react';
import {
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Plane,
  Flame,
  Leaf,
  FileCheck,
  ChevronDown,
  ChevronUp,
  MapPin,
  Sparkles,
  HelpCircle,
} from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const SAFETY_FAQS: FaqItem[] = [
  {
    question: 'Is selling and buying sky lanterns legal in India?',
    answer:
      'Yes. There is no nationwide ban on manufacturing or selling biodegradable sky lanterns in India. Major platforms like Amazon and Flipkart sell them across the country. However, local police authorities (such as Mumbai or Kolkata Police) periodically issue Section 163 BNSS (formerly Sec 144 CrPC) orders during dry festive seasons restricting flights in dense city centers. MAKE YOUR WISH fully adheres to these directives by ensuring all products are 100% wire-free, providing clear safety rules, and advising releases only in authorized open zones.',
  },
  {
    question: 'Can I release the lantern from my apartment balcony or terrace?',
    answer:
      'NO. We strictly advise AGAINST launching sky lanterns from balconies, congested residential colonies, or near overhead electric transmission wires. Sky lanterns should only ever be released in open grounds, wide open public beaches, lakesides, or large open farm stays where there are no trees or high-rise buildings in the flight path.',
  },
  {
    question: 'What is the DGCA 15-Kilometer Airport Rule?',
    answer:
      'Under Directorate General of Civil Aviation (DGCA) and Ministry of Defence flight safety protocols, releasing any airborne object with an open flame within 15 km of civil or military airports is strictly prohibited to prevent interference with descending and ascending aircraft. Please ensure your launch site is well outside airport zones.',
  },
  {
    question: 'Why are roadside cheap lanterns dangerous and illegal?',
    answer:
      'Cheap roadside copies use non-biodegradable metal wire skeletons and untreated combustible newspaper. When released, the metal wires catch on electric wires causing power blackouts, and injure birds and cattle. MAKE YOUR WISH uses 100% organic curved bamboo rings and certified flame-retardant paper that naturally decomposes within weeks.',
  },
  {
    question: 'What happens when the flame runs out in the sky?',
    answer:
      'Our solid organic beeswax fuel cell is calibrated to burn for 10 to 12 minutes. At peak altitude, the fuel cell self-extinguishes completely before descent. The lantern canopy then gently glides back down cold to the ground with zero residual flame.',
  },
];

export function SafetyComplianceSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <section
      id="safety-compliance"
      className="relative bg-white py-20 lg:py-28 border-y border-slate-200 overflow-hidden"
    >
      {/* Background ambient light */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-100/40 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-100/40 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-4 py-1 text-xs font-bold text-emerald-800 tracking-wider uppercase mb-3 shadow-xs">
            <ShieldCheck className="size-4 text-emerald-600" />
            Official Indian Safety & Legal Standards
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-tight">
            Is It Legal? How We Ensure{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-700 via-amber-700 to-orange-700">
              100% Safe & Compliant Flight
            </span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            We believe your New Year wishes should bring pure joy without risk to nature, aviation, or public safety. Here is our transparent standard on Indian laws, materials, and flight protocols.
          </p>
        </div>

        {/* 4 Pillars of Legality and Safety */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {/* Pillar 1: Wire-Free Bamboo */}
          <div className="rounded-2xl border border-slate-200 bg-gradient-to-b from-white to-amber-50/40 p-6 shadow-sm hover:shadow-md transition-shadow relative">
            <div className="size-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-4">
              <Leaf className="size-6 text-emerald-700" />
            </div>
            <span className="text-[0.7rem] font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-md">
              0% Metal Wire
            </span>
            <h3 className="text-base font-bold text-slate-900 mt-2 mb-1.5">
              Organic Bamboo Ribs
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Hazardous roadside lanterns use iron wire that cuts birds and shorts power grids. We use 100% natural pliable bamboo that completely decomposes in 45 days.
            </p>
          </div>

          {/* Pillar 2: Flame Retardant Paper */}
          <div className="rounded-2xl border border-slate-200 bg-gradient-to-b from-white to-amber-50/40 p-6 shadow-sm hover:shadow-md transition-shadow relative">
            <div className="size-12 rounded-xl bg-orange-100 text-orange-800 flex items-center justify-center mb-4">
              <Flame className="size-6 text-orange-600" />
            </div>
            <span className="text-[0.7rem] font-extrabold uppercase tracking-wider text-orange-800 bg-orange-50 border border-orange-200 px-2.5 py-0.5 rounded-md">
              DIN 4102-B1 Tested
            </span>
            <h3 className="text-base font-bold text-slate-900 mt-2 mb-1.5">
              Fire-Retardant Rice Paper
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Treated with natural mineral flame retardants. If exposed to stray sparks, the paper merely chars and immediately self-extinguishes without flaming up.
            </p>
          </div>

          {/* Pillar 3: DGCA Aviation Protocol */}
          <div className="rounded-2xl border border-slate-200 bg-gradient-to-b from-white to-amber-50/40 p-6 shadow-sm hover:shadow-md transition-shadow relative">
            <div className="size-12 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center mb-4">
              <Plane className="size-6 text-blue-600" />
            </div>
            <span className="text-[0.7rem] font-extrabold uppercase tracking-wider text-blue-800 bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-md">
              Aviation Advisory
            </span>
            <h3 className="text-base font-bold text-slate-900 mt-2 mb-1.5">
              DGCA 15-Km Safe Zone
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              In accordance with Civil Aviation rules, flying within 15 km of airports is forbidden. We educate every buyer and include flight zone maps with every parcel.
            </p>
          </div>

          {/* Pillar 4: Safe Self-Extinguishing Cell */}
          <div className="rounded-2xl border border-slate-200 bg-gradient-to-b from-white to-amber-50/40 p-6 shadow-sm hover:shadow-md transition-shadow relative">
            <div className="size-12 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center mb-4">
              <FileCheck className="size-6 text-purple-600" />
            </div>
            <span className="text-[0.7rem] font-extrabold uppercase tracking-wider text-purple-800 bg-purple-50 border border-purple-200 px-2.5 py-0.5 rounded-md">
              Drip-Free Wax
            </span>
            <h3 className="text-base font-bold text-slate-900 mt-2 mb-1.5">
              Cold Gentle Landing
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              No burning wax drips on anyone below. The fuel cell burns completely out at peak height before the lantern begins its descent back to earth.
            </p>
          </div>
        </div>

        {/* Comparison: Certified vs Illegal Roadside Copy */}
        <div className="rounded-3xl border-2 border-amber-300 bg-amber-50/40 p-6 sm:p-10 mb-16 shadow-md">
          <div className="max-w-2xl mx-auto text-center mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
              Responsible Celebration vs. Hazardous Roadside Copies
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5">
              Why investing in authentic, certified lanterns protects your family, law enforcement rules, and the environment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* MAKE YOUR WISH Standard */}
            <div className="rounded-2xl bg-white p-6 border-2 border-emerald-400 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
                <CheckCircle2 className="size-5 text-emerald-600" />
                <span>MAKE YOUR WISH — Certified Safe Edition</span>
              </div>
              <ul className="space-y-3 text-xs text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="size-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>100% Bamboo Ribs:</strong> Zero metal wires; won’t harm animals or disrupt electrical lines.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="size-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Flame-Retardant Rice Paper:</strong> Does not sustain open flame or burst mid-flight.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="size-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Fuel Calibrated to Burn Out Mid-Air:</strong> Lands completely extinguished and cool.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="size-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Full Safety Protocol Included:</strong> QR-code flight guide & airport zone warning on box.</span>
                </li>
              </ul>
            </div>

            {/* Dangerous Roadside Copy */}
            <div className="rounded-2xl bg-white p-6 border border-red-200 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-red-800 font-bold text-sm">
                <XCircle className="size-5 text-red-500" />
                <span>Hazardous / Cheap Roadside Chinese Copies</span>
              </div>
              <ul className="space-y-3 text-xs text-slate-700">
                <li className="flex items-start gap-2">
                  <XCircle className="size-4 text-red-500 shrink-0 mt-0.5" />
                  <span><strong>Iron Metal Wire Skeleton:</strong> Entangles cattle, birds, and creates severe electrical short circuits.</span>
                </li>
                <li className="flex items-start gap-2">
                  <XCircle className="size-4 text-red-500 shrink-0 mt-0.5" />
                  <span><strong>Untreated Thin Paper:</strong> Catches fire in the wind, dropping flaming debris on buildings.</span>
                </li>
                <li className="flex items-start gap-2">
                  <XCircle className="size-4 text-red-500 shrink-0 mt-0.5" />
                  <span><strong>Kerosene-Soaked Cloth:</strong> Drips blazing chemical fuel onto people and dry grass.</span>
                </li>
                <li className="flex items-start gap-2">
                  <XCircle className="size-4 text-red-500 shrink-0 mt-0.5" />
                  <span><strong>Subject to Police Confiscation:</strong> Liable under Section 188 IPC / 223 BNS.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Where You Can & Cannot Fly Guide */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-6">
            <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm mb-3">
              <CheckCircle2 className="size-5 text-emerald-600" />
              <span>Recommended Launch Sites (Safe & Approved)</span>
            </div>
            <ul className="space-y-2.5 text-xs text-slate-700">
              <li className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-emerald-600" />
                <span><strong>Open Sea Beaches:</strong> Coastal sea breeze directs lanterns safely over water.</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-emerald-600" />
                <span><strong>Wide Agricultural Farmlands & Countryside:</strong> Zero structures in flight path.</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-emerald-600" />
                <span><strong>Large Sports Grounds & Open Lakeside Resorts:</strong> Clear open 360° clearance.</span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-6">
            <div className="flex items-center gap-2 text-amber-950 font-bold text-sm mb-3">
              <AlertTriangle className="size-5 text-amber-600" />
              <span>Prohibited Launch Zones (Do NOT Launch Here)</span>
            </div>
            <ul className="space-y-2.5 text-xs text-slate-700">
              <li className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-amber-600" />
                <span><strong>Within 15 KM of Civil or Military Airports</strong> (DGCA flight path zone).</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-amber-600" />
                <span><strong>Apartment Balconies & Rooftops</strong> inside congested urban colonies.</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-amber-600" />
                <span><strong>Near Overhead High-Tension Cables, Dry Forests, or Fuel Depots.</strong></span>
              </li>
            </ul>
          </div>
        </div>

        {/* Safety & Legal FAQs Accordion */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-6">
            <h3 className="text-xl font-bold text-slate-900">
              Frequently Asked Legal & Safety Questions
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Have doubts about legal permissions, municipal rules, or eco-safety? Read below.
            </p>
          </div>

          <div className="space-y-3">
            {SAFETY_FAQS.map((faq, index) => (
              <div
                key={index}
                className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left p-4.5 flex items-center justify-between gap-4 font-semibold text-xs sm:text-sm text-slate-900 hover:text-amber-800 transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <HelpCircle className="size-4 text-amber-600 shrink-0" />
                    {faq.question}
                  </span>
                  {openFaq === index ? (
                    <ChevronUp className="size-4 text-slate-500 shrink-0" />
                  ) : (
                    <ChevronDown className="size-4 text-slate-500 shrink-0" />
                  )}
                </button>
                {openFaq === index && (
                  <div className="p-4.5 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
