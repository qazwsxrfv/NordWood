import { useEffect, useState } from 'react'
import { Plus, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import type { Product } from '../types'

interface ProductModalProps {
  product: Product | null
  onClose: () => void
}

const formatPrice = (price: number) => `${new Intl.NumberFormat('ru-RU').format(price)} ₽`

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const { addItem } = useCart()
  const [color, setColor] = useState('')

  useEffect(() => {
    if (product) setColor(product.colors[0] ?? '')
  }, [product])

  useEffect(() => {
    if (!product) return
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [product, onClose])

  if (!product) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-0 backdrop-blur-sm sm:p-5" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section role="dialog" aria-modal="true" aria-labelledby="product-title" className="relative max-h-[100dvh] w-full overflow-y-auto bg-cream sm:max-h-[90vh] sm:max-w-4xl sm:rounded-sm">
        <button onClick={onClose} aria-label="Закрыть" className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-cream/90"><X size={20} /></button>
        <div className="grid md:grid-cols-2">
          <div className="aspect-square bg-sand md:aspect-auto"><img src={product.image} alt={product.name} className="h-full w-full object-cover" /></div>
          <div className="flex flex-col p-6 sm:p-10">
            <span className="text-[11px] uppercase tracking-[1.6px] text-muted">{product.category}</span>
            <h2 id="product-title" className="mt-2 font-display text-3xl font-semibold tracking-tight">{product.name}</h2>
            <p className="mt-4 text-sm leading-6 text-muted">{product.description}</p>
            <div className="mt-7 border-y border-black/10 py-5">
              <p className="text-xs uppercase tracking-[1px] text-muted">Материалы</p>
              <p className="mt-2 text-sm leading-6">{product.materials}</p>
              <p className="mt-4 text-xs uppercase tracking-[1px] text-muted">Габариты</p>
              <p className="mt-2 text-sm">{product.dimensions}</p>
            </div>
            <div className="mt-6">
              <p className="text-xs uppercase tracking-[1px] text-muted">Цвет / ткань</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.colors.map((option) => <button key={option} onClick={() => setColor(option)} className={`rounded-full border px-3 py-2 text-xs transition ${color === option ? 'border-ink bg-ink text-white' : 'border-black/15 hover:border-ink'}`}>{option}</button>)}
              </div>
            </div>
            <div className="mt-auto flex items-center justify-between gap-4 pt-8">
              <span className="font-display text-xl font-bold">{formatPrice(product.price)}</span>
              <button onClick={() => { addItem(product); onClose() }} className="button-primary"><Plus size={16} /> В корзину</button>
            </div>
            <p className="mt-4 text-xs text-muted">Индивидуальные варианты отделки доступны в шоуруме</p>
          </div>
        </div>
      </section>
    </div>
  )
}
