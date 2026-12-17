import { ArrowUpRight, Plus } from 'lucide-react'
import { useCart } from '../context/CartContext'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  onDetails: (product: Product) => void
}

const formatPrice = (price: number) => `${new Intl.NumberFormat('ru-RU').format(price)} ₽`

export default function ProductCard({ product, onDetails }: ProductCardProps) {
  const { addItem } = useCart()

  return (
    <article className="group min-w-0">
      <button onClick={() => onDetails(product)} className="relative block aspect-[4/4.5] w-full overflow-hidden rounded-sm bg-sand text-left">
        <img src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]" />
        {product.badge && <span className="absolute left-3 top-3 rounded-full bg-cream/95 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[1px]">{product.badge}</span>}
        <span className="absolute bottom-3 right-3 grid h-10 w-10 translate-y-2 place-items-center rounded-full bg-cream opacity-0 shadow-soft transition duration-300 group-hover:translate-y-0 group-hover:opacity-100"><ArrowUpRight size={18} /></span>
      </button>
      <div className="flex items-start justify-between gap-3 pt-4">
        <button onClick={() => onDetails(product)} className="text-left">
          <span className="text-[10px] uppercase tracking-[1.5px] text-muted">{product.category}</span>
          <h3 className="mt-1 font-display text-[15px] font-semibold">{product.name}</h3>
          <p className="mt-1 text-xs text-muted">{product.dimensions}</p>
        </button>
        <div className="shrink-0 text-right">
          <p className="pt-4 text-sm font-semibold">{formatPrice(product.price)}</p>
          <button onClick={() => addItem(product)} className="mt-2 inline-flex items-center gap-1 text-xs text-muted transition hover:text-ink"><Plus size={14} /> В корзину</button>
        </div>
      </div>
    </article>
  )
}
