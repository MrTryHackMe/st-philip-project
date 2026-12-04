import { useState } from 'react';
import { formatPrice, type Product } from '../data/products';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, size?: string) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="bg-white rounded-[14px] border border-[#E2DFD7] overflow-hidden flex flex-col">
      <div className="aspect-[4/3] bg-[#F3F1EB] overflow-hidden">
        {!imageError ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-[#130051] text-[#FED404] font-display text-3xl font-semibold">
            {product.name.charAt(0)}
          </div>
        )}
      </div>

      <div className="p-5 flex flex-col flex-1">
        <p className="text-xs uppercase tracking-wider text-[#565282] mb-1">
          {product.category}
        </p>

        <h3 className="font-display text-lg font-semibold text-[#130051] leading-snug mb-1.5">
          {product.name}
        </h3>

        <p className="text-sm text-[#565282] leading-relaxed mb-4 flex-1">
          {product.description}
        </p>

        <div className="flex items-center justify-between gap-3">
          <span className="text-lg font-bold text-[#130051] tabular-nums">
            {formatPrice(product.price)}
          </span>
          <button
            type="button"
            onClick={() => onAddToCart(product, product.sizes[0])}
            className="bg-[#FED404] hover:bg-[#ECC300] text-[#130051] px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#130051]"
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}
