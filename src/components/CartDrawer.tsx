import { useEffect, useState, type FormEvent } from 'react'
import { Check, Minus, Plus, Trash2, X } from 'lucide-react'
import { useCart } from '../context/CartContext'

interface CartDrawerProps {
  open: boolean
  onClose: () => void
}

const formatPrice = (price: number) => `${new Intl.NumberFormat('ru-RU').format(price)} ₽`

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, total, updateQuantity, removeItem, clearCart } = useCart()
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
    clearCart()
  }

  return (
    <div className={`fixed inset-0 z-40 ${open ? 'pointer-events-auto' : 'pointer-events-none'}`} aria-hidden={!open}>
      <button onClick={onClose} aria-label="Закрыть корзину" className={`absolute inset-0 bg-ink/45 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`} />
      <aside role="dialog" aria-modal="true" aria-labelledby="cart-title" className={`absolute bottom-0 right-0 top-0 flex w-full max-w-[500px] flex-col bg-cream shadow-soft transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between border-b border-black/10 px-6 py-5 sm:px-8">
          <div><h2 id="cart-title" className="font-display text-xl font-semibold">Ваша корзина</h2><p className="mt-1 text-xs text-muted">{items.length} {items.length === 1 ? 'товар' : 'товаров'}</p></div>
          <button onClick={onClose} aria-label="Закрыть" className="grid h-10 w-10 place-items-center rounded-full hover:bg-sand"><X size={20} /></button>
        </div>
        {submitted ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="grid h-16 w-16 place-items-center rounded-full bg-[#e6eee4] text-[#55724e]"><Check size={28} /></div>
            <h3 className="mt-6 font-display text-2xl font-semibold">Заявка отправлена</h3>
            <p className="mt-3 max-w-xs text-sm leading-6 text-muted">Спасибо! Наш менеджер свяжется с вами в ближайшее время для подтверждения заказа.</p>
            <button onClick={() => { setSubmitted(false); onClose() }} className="button-secondary mt-7">Продолжить покупки</button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="text-5xl">⌂</div>
            <h3 className="mt-5 font-display text-xl font-semibold">Пока здесь пусто</h3>
            <p className="mt-2 text-sm text-muted">Добавьте что-нибудь уютное для вашего дома</p>
            <button onClick={onClose} className="button-secondary mt-6">Перейти к покупкам</button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 sm:px-8">
              <div className="divide-y divide-black/10">
                {items.map(({ product, quantity }) => (
                  <div key={product.id} className="flex gap-4 py-5">
                    <img src={product.image} alt={product.name} className="h-[94px] w-[94px] shrink-0 rounded-sm object-cover" />
                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex justify-between gap-2">
                        <div><p className="font-display text-sm font-semibold">{product.name}</p><p className="mt-1 text-xs text-muted">{product.category}</p></div>
                        <button onClick={() => removeItem(product.id)} aria-label={`Удалить ${product.name}`} className="h-fit text-muted transition hover:text-red-700"><Trash2 size={16} /></button>
                      </div>
                      <div className="flex items-end justify-between">
                        <div className="flex items-center rounded-full border border-black/10">
                          <button aria-label="Уменьшить количество" onClick={() => updateQuantity(product.id, quantity - 1)} className="grid h-8 w-8 place-items-center"><Minus size={13} /></button>
                          <span className="min-w-6 text-center text-xs">{quantity}</span>
                          <button aria-label="Увеличить количество" onClick={() => updateQuantity(product.id, quantity + 1)} className="grid h-8 w-8 place-items-center"><Plus size={13} /></button>
                        </div>
                        <p className="text-sm font-semibold">{formatPrice(product.price * quantity)}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="border-t border-black/10 px-6 py-5 sm:px-8">
              <div className="mb-5 flex justify-between text-sm"><span className="text-muted">Итого</span><span className="font-display text-lg font-bold">{formatPrice(total)}</span></div>
              <form onSubmit={handleSubmit} className="grid gap-3">
                <input required minLength={2} name="name" placeholder="Ваше имя" autoComplete="name" className="form-input" />
                <input required name="phone" type="tel" inputMode="tel" pattern="[\+0-9\s\-\(\)]{10,}" placeholder="Телефон" autoComplete="tel" className="form-input" />
                <input required minLength={5} name="address" placeholder="Адрес доставки" autoComplete="street-address" className="form-input" />
                <textarea name="comment" rows={2} placeholder="Комментарий к заказу" className="form-input resize-none" />
                <button type="submit" className="button-primary mt-1 w-full justify-center">Оформить заказ</button>
                <p className="text-center text-[10px] leading-4 text-muted">Нажимая кнопку, вы соглашаетесь на обработку персональных данных</p>
              </form>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
