import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import type { CartItem } from "@/lib/store-data";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: string) => void;
  onUpdateQty: (id: string, qty: number) => void;
  total: number;
}

const CartDrawer = ({ isOpen, onClose, items, onRemove, onUpdateQty, total }: CartDrawerProps) => {
  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-50 bg-foreground/30 backdrop-blur-sm" onClick={onClose}
        style={{ animation: "fadeIn 0.2s ease both" }}
      />
      <div className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-card border-l border-border shadow-2xl flex flex-col"
        style={{ animation: "slideInRight 0.35s cubic-bezier(0.16,1,0.3,1) both" }}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-border">
          <h2 className="font-display text-xl font-semibold text-card-foreground">Your Cart</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-muted transition-colors active:scale-95" aria-label="Close cart">
            <X size={20} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground gap-4 px-6">
            <ShoppingBag size={48} strokeWidth={1.2} />
            <p className="text-lg font-medium">Your cart is empty</p>
            <button onClick={onClose} className="text-sm text-accent font-semibold hover:underline">
              Continue shopping
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 p-3 rounded-lg bg-background"
                  style={{ animation: "fadeIn 0.3s ease both" }}
                >
                  <img src={item.image} alt={item.name} className="w-20 h-20 rounded-md object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-sm text-card-foreground truncate">{item.name}</h3>
                    <p className="text-sm text-muted-foreground">${item.price}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                        className="w-7 h-7 rounded-md bg-muted flex items-center justify-center hover:bg-border transition-colors active:scale-90"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="text-sm font-medium tabular-nums w-6 text-center">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                        className="w-7 h-7 rounded-md bg-muted flex items-center justify-center hover:bg-border transition-colors active:scale-90"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                  <button onClick={() => onRemove(item.id)} className="self-start p-1 text-muted-foreground hover:text-destructive transition-colors">
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>

            <div className="border-t border-border px-6 py-5 space-y-4">
              <div className="flex justify-between text-lg font-semibold text-card-foreground">
                <span>Total</span>
                <span className="tabular-nums">${total.toFixed(2)}</span>
              </div>
              <button className="w-full py-3.5 bg-primary text-primary-foreground font-semibold rounded-lg hover:brightness-110 active:scale-[0.98] transition-all duration-200 shadow-md">
                Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
