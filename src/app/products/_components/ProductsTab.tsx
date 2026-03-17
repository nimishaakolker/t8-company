'use client';
import { useProducts } from '../_hooks/useProducts';
import { ProductCard } from './ProductCard';
import { Card, Button } from '@/components/ui';

export function ProductsTab() {
  const { products } = useProducts();

  return (
    <div className="space-y-8 animate-slide-up">

      {/* Header */}
      <Card padding="lg" className="text-center">
        <p className="text-xs font-bold text-brand-light uppercase tracking-widest mb-3">Platform</p>
        <h2 className="text-3xl sm:text-4xl font-black text-brand-brown mb-4 leading-tight font-display">
          Everything you need to<br className="hidden sm:block" /> network smarter
        </h2>
        <p className="text-base text-brand-brown/70 max-w-xl mx-auto leading-relaxed">
          Throne8 is a unified platform — AI networking, enterprise security, deep analytics,
          and employer branding, all in one place.
        </p>
      </Card>

      {/* Product grid */}
      <div className="grid md:grid-cols-2 gap-5">
        {products.map((product, idx) => (
          <ProductCard key={product.id} product={product} wide={idx === 0} />
        ))}
      </div>

      {/* Bottom CTA */}
      <Card padding="lg" className="text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-brown/5 via-transparent to-brand-medium/5 pointer-events-none" aria-hidden="true" />
        <div className="relative z-10">
          <h3 className="text-2xl font-black text-brand-brown mb-3 font-display">Ready to network smarter?</h3>
          <p className="text-sm text-brand-brown/70 mb-6 max-w-md mx-auto">
            Join 50,000+ professionals on Throne8. Get started free — no credit card required.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Button variant="primary" size="lg">Get started free</Button>
            <Button variant="outline" size="lg">Book a demo</Button>
          </div>
          <p className="text-xs text-brand-brown/40 mt-4">
            Trusted by teams at 1,200+ companies across 28 countries
          </p>
        </div>
      </Card>
    </div>
  );
}
