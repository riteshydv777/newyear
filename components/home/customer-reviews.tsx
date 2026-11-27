'use client';

import { useState, useEffect } from 'react';
import { Star, ShieldCheck, Sparkles, MessageSquarePlus } from 'lucide-react';

interface Review {
  id: number;
  author_name: string;
  city: string;
  rating: number;
  title: string;
  comment: string;
  wish_highlight?: string;
  verified_purchase: boolean;
  created_at: string;
}

const FALLBACK_REVIEWS: Review[] = [
  {
    id: 1,
    author_name: 'Priyanka & Siddharth Roy',
    city: 'Mumbai',
    rating: 5,
    title: 'Unbelievably magical! The quality is genuine luxury.',
    comment:
      'We wrote our dream for our new home on the lantern. The paper is thick, flame resistant, and rose so gracefully without smoke or wobble. When it ascended into the midnight sky, it truly felt divine. Delivered in 2 days in flawless packaging.',
    wish_highlight: 'May our new home be filled with laughter and endless blessings in 2027.',
    verified_purchase: true,
    created_at: '2026-11-15',
  },
  {
    id: 2,
    author_name: 'Rohan Deshmukh',
    city: 'Bengaluru',
    rating: 5,
    title: 'Real craftsmanship. Far superior to cheap roadside lanterns.',
    comment:
      'Last year I bought cheap ones from local market and they tore easily. MAKE YOUR WISH lanterns are in a completely different league — pure organic bamboo, zero wire to harm birds, and the gold lettering of my wish was printed so beautifully!',
    wish_highlight: 'A year of inner calm, good health for my parents, and breakthrough career growth.',
    verified_purchase: true,
    created_at: '2026-11-12',
  },
  {
    id: 3,
    author_name: 'Dr. Ananya Sen',
    city: 'Kolkata',
    rating: 5,
    title: 'Our entire family was in tears of joy at midnight.',
    comment:
      'Ordered the Constellation box for 5 of us. Everyone wrote their deepest personal wish. Lighting them together created an unforgettable memory. The customer support even called to verify our wish spellings. 10/10 recommend!',
    wish_highlight: 'Healing for the world, strength for our patients, and togetherness forever.',
    verified_purchase: true,
    created_at: '2026-11-10',
  },
  {
    id: 4,
    author_name: 'Kabir & Meera Varma',
    city: 'Delhi NCR',
    rating: 5,
    title: 'Eco-safe, wire-free and safe flame. Perfect New Year tradition.',
    comment:
      'I was hesitant about environmental safety, but their wire-free biodegradable rice paper and organic wax fuel gave me full peace of mind. Beautiful flight time of nearly 12 minutes.',
    wish_highlight: 'May 2027 bring courage to pursue what our hearts truly love.',
    verified_purchase: true,
    created_at: '2026-11-08',
  },
];

export function CustomerReviews() {
  const [reviews, setReviews] = useState<Review[]>(FALLBACK_REVIEWS);
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [wish, setWish] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    fetch('/api/reviews')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.reviews && data.reviews.length > 0) {
          setReviews(data.reviews);
        }
      })
      .catch((err) => console.error(err));
  }, []);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          author_name: name,
          city,
          rating,
          comment,
          wish_highlight: wish,
        }),
      });
      const data = await res.json();
      setSubmitting(false);
      if (res.ok && data.success) {
        setSuccessMsg('Thank you! Your verified celebration review has been posted.');
        setTimeout(() => {
          setShowModal(false);
          setSuccessMsg('');
        }, 2500);
      }
    } catch {
      setSubmitting(false);
    }
  };

  return (
    <section id="reviews" className="bg-white py-20 lg:py-28 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-100/60 px-4 py-1 text-xs font-bold uppercase tracking-wider text-amber-900 mb-3">
              <Sparkles className="size-3.5 text-amber-700" />
              Verified Stories
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-slate-900">
              Celebrated by Over <span className="text-amber-700">18,400+ Dreamers</span>
            </h2>
            <div className="flex items-center gap-3 mt-3">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-4 fill-amber-400 text-amber-500" />
                ))}
              </div>
              <span className="font-serif text-base text-slate-900 font-bold">4.9 / 5.0</span>
              <span className="text-xs text-slate-500">• Verified Customer Reviews across India</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold text-slate-800 hover:border-amber-500 hover:text-amber-700 hover:bg-amber-50/50 transition-colors uppercase tracking-wider self-start md:self-end shadow-sm"
          >
            <MessageSquarePlus className="size-4" />
            <span>Write a Review</span>
          </button>
        </div>

        {/* Reviews Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="rounded-3xl border border-slate-200 bg-[#FAF9F5] p-6 flex flex-col justify-between shadow-sm hover:shadow-xl hover:border-amber-300 transition-all duration-300"
            >
              <div className="space-y-3">
                {/* Stars */}
                <div className="flex text-amber-500">
                  {[...Array(rev.rating || 5)].map((_, i) => (
                    <Star key={i} className="size-3.5 fill-amber-400 text-amber-500" />
                  ))}
                </div>

                <h3 className="font-serif text-base text-slate-900 font-bold leading-snug">
                  {rev.title || 'Pure Magic!'}
                </h3>

                <p className="text-xs leading-relaxed text-slate-600 italic">
                  &ldquo;{rev.comment}&rdquo;
                </p>

                {/* Highlighted wish */}
                {rev.wish_highlight && (
                  <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-3 mt-2">
                    <p className="text-[0.65rem] uppercase tracking-wider text-amber-800 font-bold flex items-center gap-1 mb-1">
                      <Sparkles className="size-2.5 text-amber-600" />
                      Inscribed Wish:
                    </p>
                    <p className="font-serif text-xs text-amber-950 italic">
                      &ldquo;{rev.wish_highlight}&rdquo;
                    </p>
                  </div>
                )}
              </div>

              {/* Author footer */}
              <div className="pt-4 mt-4 border-t border-slate-200/80 flex items-center justify-between">
                <div>
                  <p className="font-bold text-xs text-slate-900">{rev.author_name}</p>
                  <p className="text-[0.68rem] text-slate-500">{rev.city || 'India'}</p>
                </div>
                {rev.verified_purchase && (
                  <span className="flex items-center gap-1 text-[0.65rem] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    <ShieldCheck className="size-3" />
                    Verified
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Write Review Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl relative text-slate-900">
            <h3 className="font-serif text-2xl font-bold text-slate-900 mb-1">Share Your Wish Experience</h3>
            <p className="text-xs text-slate-500 mb-5">
              Tell other celebration dreamers how your lantern rose into the midnight sky.
            </p>

            {successMsg ? (
              <div className="rounded-2xl border border-emerald-300 bg-emerald-50 p-4 text-xs text-emerald-800 text-center font-medium">
                {successMsg}
              </div>
            ) : (
              <form onSubmit={handleSubmitReview} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Sneha Patel"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">City *</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Pune, Jaipur"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Rating</label>
                  <select
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none"
                  >
                    <option value={5}>5 Stars — Absolutely Magical</option>
                    <option value={4}>4 Stars — Very Beautiful</option>
                    <option value={3}>3 Stars — Average</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Your Review *</label>
                  <textarea
                    required
                    rows={3}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="How was the flight quality, rice paper texture, and delivery packaging?"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Your Inscribed Wish (Optional)</label>
                  <input
                    type="text"
                    value={wish}
                    onChange={(e) => setWish(e.target.value)}
                    placeholder="What wish did you send into the sky?"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 rounded-full bg-amber-600 py-3 text-xs font-bold text-white uppercase hover:bg-amber-700 transition-colors shadow-md"
                  >
                    {submitting ? 'Submitting...' : 'Post Verified Review'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="rounded-full border border-slate-200 px-4 py-3 text-xs font-medium text-slate-600 hover:text-slate-900"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
