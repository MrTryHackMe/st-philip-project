import { useEffect, useState } from 'react';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import { formatPrice, type Product } from '../data/products';

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: number, size: string, delta: number) => void;
  onRemoveItem: (productId: number, size: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [checkedOut, setCheckedOut] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen && checkedOut) {
      setCheckedOut(false);
    }
  }, [isOpen, checkedOut]);

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/35"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        aria-label="Shopping cart"
        className="relative z-10 w-full max-w-md bg-[#FAF9F6] h-full flex flex-col border-l border-[#E2DFD7]"
      >
        <div className="px-6 py-4 border-b border-[#E2DFD7] bg-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="font-display text-xl font-bold text-[#130051]">
              Your cart
            </h2>
            {totalCount > 0 && (
              <span className="text-xs font-medium text-[#565282] tabular-nums">
                ({totalCount})
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping cart"
            className="h-9 w-9 rounded-full border border-[#E2DFD7] bg-[#FAF9F6] text-[#130051] grid place-items-center hover:bg-[#ECE9E1] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {checkedOut ? (
            <div className="py-12 text-center flex flex-col items-center">
              <h3 className="font-display text-xl font-bold text-[#130051] mb-2">
                Thanks for shopping with us
              </h3>
              <p className="text-sm text-[#565282] max-w-xs leading-relaxed mb-6">
                Visit ST. Philip Enterprise at Makola Market to complete your purchase and pick up your items.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCheckedOut(false);
                  onClose();
                }}
                className="bg-[#130051] hover:bg-[#1E0A6B] text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-colors cursor-pointer"
              >
                Back to shop
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center flex flex-col items-center">
              <p className="font-display text-lg font-semibold text-[#130051] mb-1">
                Your cart is empty
              </p>
              <p className="text-sm text-[#565282] max-w-xs mb-6">
                Add shirts or shoes from the store to see them here.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="bg-[#FED404] hover:bg-[#ECC300] text-[#130051] px-6 py-2.5 rounded-full text-sm font-semibold transition-colors cursor-pointer"
              >
                Continue shopping
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E2DFD7]">
              {items.map((item) => (
                <li
                  key={`${item.product.id}-${item.size}`}
                  className="py-4 first:pt-0 flex items-center gap-4"
                >
                  <div className="w-14 h-14 rounded-[10px] bg-[#F3F1EB] border border-[#E2DFD7] overflow-hidden shrink-0">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="font-display text-sm font-semibold text-[#130051] truncate">
                      {item.product.name}
                    </p>
                    <p className="text-xs text-[#565282] mt-0.5 tabular-nums">
                      {formatPrice(item.product.price)}
                    </p>

                    <div className="mt-2 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.product.id, item.size, -1)}
                        aria-label={`Decrease quantity of ${item.product.name}`}
                        className="w-7 h-7 rounded-full border border-[#E2DFD7] bg-white text-[#130051] grid place-items-center hover:bg-[#ECE9E1] transition-colors cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-semibold text-[#130051] w-5 text-center tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.product.id, item.size, 1)}
                        aria-label={`Increase quantity of ${item.product.name}`}
                        className="w-7 h-7 rounded-full border border-[#E2DFD7] bg-white text-[#130051] grid place-items-center hover:bg-[#ECE9E1] transition-colors cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <span className="text-sm font-bold text-[#130051] tabular-nums">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.product.id, item.size)}
                      aria-label={`Remove ${item.product.name}`}
                      className="text-[#565282] hover:text-red-600 transition-colors cursor-pointer p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && !checkedOut && (
          <div className="px-6 py-5 border-t border-[#E2DFD7] bg-white space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#565282]">Total</span>
              <strong className="text-xl font-bold text-[#130051] tabular-nums">
                {formatPrice(subtotal)}
              </strong>
            </div>

            <button
              type="button"
              onClick={() => {
                onClearCart();
                setCheckedOut(true);
              }}
              className="w-full bg-[#FED404] hover:bg-[#ECC300] text-[#130051] py-3 rounded-full text-sm font-bold transition-colors cursor-pointer"
            >
              Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
