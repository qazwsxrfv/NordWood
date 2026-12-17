import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, ShoppingBag, X } from 'lucide-react'
import { useCart } from '../context/CartContext'

interface HeaderProps {
  onCartOpen: () => void
}

export default function Header({ onCartOpen }: HeaderProps) {
  const { count } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="sticky top-0 z-30 border-b border-black/[0.05] bg-cream/95 backdrop-blur-md">
      <div className="page-shell flex h-[76px] items-center justify-between">
        <Link to="/" className="font-display text-[23px] font-extrabold tracking-[-1.3px]" onClick={closeMenu}>
          nord<span className="text-wood">wood</span><span className="ml-1 text-[10px] font-medium tracking-[2px] text-muted">HOME</span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          <NavLink to="/catalog" className="nav-link">Каталог</NavLink>
          <a href="/#about" className="nav-link">О нас</a>
          <a href="/#delivery" className="nav-link">Доставка и сборка</a>
          <a href="/#contacts" className="nav-link">Контакты</a>
        </nav>
        <div className="flex items-center gap-3">
          <button onClick={onCartOpen} aria-label={`Корзина, товаров: ${count}`} className="relative grid h-11 w-11 place-items-center rounded-full transition hover:bg-sand/70">
            <ShoppingBag size={21} strokeWidth={1.6} />
            {count > 0 && <span className="absolute -right-0.5 -top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-ink px-1 text-[10px] font-semibold text-white">{count}</span>}
          </button>
          <button onClick={() => setMenuOpen((open) => !open)} className="grid h-11 w-11 place-items-center rounded-full hover:bg-sand/70 md:hidden" aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav className="absolute left-0 right-0 top-full flex flex-col gap-5 border-t border-black/5 bg-cream px-6 py-6 shadow-soft md:hidden">
          <NavLink to="/catalog" onClick={closeMenu} className="nav-link">Каталог</NavLink>
          <a href="/#about" onClick={closeMenu} className="nav-link">О нас</a>
          <a href="/#delivery" onClick={closeMenu} className="nav-link">Доставка и сборка</a>
          <a href="/#contacts" onClick={closeMenu} className="nav-link">Контакты</a>
        </nav>
      )}
    </header>
  )
}
