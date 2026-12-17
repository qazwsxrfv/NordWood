import { ArrowUpRight, Instagram, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer id="contacts" className="bg-[#292b28] text-white">
      <div className="page-shell grid gap-12 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:py-20">
        <div>
          <Link to="/" className="font-display text-2xl font-extrabold tracking-[-1px]">nord<span className="text-[#c59d76]">wood</span></Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-white/55">Мебель, в которой хочется остаться. Создаём вещи для жизни, а не для витрины.</p>
        </div>
        <div>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[1.6px] text-white/45">Навигация</p>
          <div className="flex flex-col items-start gap-3 text-sm text-white/75">
            <Link to="/catalog" className="footer-link">Каталог</Link>
            <a href="/#about" className="footer-link">О нас</a>
            <a href="/#delivery" className="footer-link">Доставка и сборка</a>
          </div>
        </div>
        <div>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[1.6px] text-white/45">Будем рады видеть</p>
          <p className="flex items-start gap-2 text-sm leading-6 text-white/75"><MapPin size={16} className="mt-1 shrink-0 text-[#c59d76]" />Москва, ул. Большая Никитская, 22</p>
          <a href="tel:+74951234567" className="mt-3 flex items-center gap-2 text-sm text-white/75"><Phone size={15} className="text-[#c59d76]" />+7 (495) 123-45-67</a>
          <a href="https://instagram.com" className="mt-4 inline-flex items-center gap-2 text-sm text-white/75 footer-link"><Instagram size={16} />Мы в соцсетях <ArrowUpRight size={13} /></a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="page-shell flex flex-col gap-2 py-5 text-xs text-white/35 sm:flex-row sm:justify-between">
          <span>© 2025 NordWood. Сделано с заботой о доме.</span>
          <span>Материалы сайта носят информационный характер</span>
        </div>
      </div>
    </footer>
  )
}
