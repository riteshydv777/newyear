'use client'

import Image from 'next/image'
import { useState } from 'react'
import { useCart } from '@/components/cart/cart-provider'
import { Reveal } from '@/components/motion/reveal'
import { formatPrice, maxPurchasableQuantity, product } from '@/lib/product'
import { cn } from '@/lib/utils'

export function ProductShowcase() {
  const [activeImage, setActiveImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const { addToCart } = useCart()
  const image = product.images[activeImage]
  const isAvailable = product.stockUnits > 0

  return (
    <section id="shop" aria-labelledby="shop-title" className="border-y border-white/10 bg-midnight">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-28 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:px-10 lg:py-36">
        <Reveal className="flex flex-col gap-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-abyss">
            <Image
              key={image.src}
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover transition-opacity duration-700"
              priority={activeImage === 0}
            />
          </div>
          <ul className="grid grid-cols-3 gap-4" aria-label="Product images">
            {product.images.map((item, index) => (
              <li key={item.src}>
                <button
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`Show image ${index + 1} of ${product.images.length}`}
                  aria-pressed={activeImage === index}
                  className={cn(
                    'relative block aspect-square w-full overflow-hidden rounded-xl border transition-colors focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none',
                    activeImage === index ? 'border-gold' : 'border-white/10 hover:border-white/40',
                  )}
                >
                  <Image src={item.src} alt="" fill sizes="20vw" className="object-cover" />
                </button>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.15} className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <p className="text-xs tracking-[0.3em] text-muted-gold uppercase">The Lantern</p>
            <h2 id="shop-title" className="font-serif text-4xl leading-tight text-ivory sm:text-5xl">
              MAKE YOUR WISH <span className="text-gold">Sky Lantern</span>
            </h2>
            <p className="text-base leading-relaxed text-ivory/75">{product.description}</p>
          </div>

          <p className="flex items-baseline gap-4">
            <span className="font-serif text-4xl text-gold">{formatPrice(product.price)}</span>
            <span className="text-sm text-ivory/60">Inclusive of lantern only</span>
          </p>

          <div className="flex flex-col gap-3 text-sm">
            <p className="flex items-center gap-2" role="status">
              <span
                aria-hidden="true"
                className={cn('size-2 rounded-full', isAvailable ? 'bg-emerald-400' : 'bg-red-400')}
              />
              <span className="text-ivory/85">
                {isAvailable ? `In stock · ${product.stockUnits} lanterns available` : 'Sold out'}
              </span>
            </p>
          </div>

          <dl className="divide-y divide-white/10 border-y border-white/10">
            {product.details.map((detail) => (
              <div key={detail.label} className="grid grid-cols-[7rem_1fr] gap-4 py-4 text-sm">
                <dt className="text-xs tracking-[0.18em] text-muted-gold uppercase">{detail.label}</dt>
                <dd className="text-ivory/85">{detail.value}</dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-col gap-5">
            <fieldset className="flex items-center gap-4">
              <legend className="sr-only">Quantity</legend>
              <div className="flex items-center rounded-full border border-white/20">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                  disabled={quantity <= 1}
                  className="size-11 rounded-full transition-colors hover:text-gold disabled:opacity-35 focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
                >
                  −
                </button>
                <output aria-live="polite" className="w-10 text-center tabular-nums">
                  {quantity}
                </output>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((value) => Math.min(maxPurchasableQuantity, value + 1))}
                  disabled={quantity >= maxPurchasableQuantity}
                  className="size-11 rounded-full transition-colors hover:text-gold disabled:opacity-35 focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
                >
                  +
                </button>
              </div>
              <span className="text-xs text-ivory/55">Up to {maxPurchasableQuantity} per order</span>
            </fieldset>

            <button
              type="button"
              disabled={!isAvailable}
              onClick={() =>
                addToCart(
                  {
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.images[0].src,
                  },
                  quantity
                )
              }
              className="inline-flex h-14 items-center justify-center rounded-full bg-gold px-8 text-xs font-medium tracking-[0.22em] text-abyss uppercase transition-colors hover:bg-amber disabled:opacity-40 focus-visible:ring-2 focus-visible:ring-ivory focus-visible:outline-none"
            >
              Add to Bag
            </button>
          </div>

          <aside
            aria-labelledby="safety-title"
            className="rounded-2xl border border-gold/30 bg-royal/60 p-6 text-sm leading-relaxed text-ivory/75"
          >
            <h3 id="safety-title" className="mb-2 text-xs tracking-[0.22em] text-gold uppercase">
              Safety First
            </h3>
            <p>
              Sky lanterns contain an open flame. Check local laws and restrictions before any release, and never release
              near airports, in dry or hazardous conditions, or where release is prohibited. Where release is not permitted,
              your lantern is just as beautiful as a decorative keepsake.
            </p>
          </aside>
        </Reveal>
      </div>
    </section>
  )
}
