import { ArrowDown, ArrowRight, BadgeCheck, CreditCard, Sofa, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { categories, categoryImages, products } from '../data/products'
import type { Category, Product } from '../types'

interface HomePageProps {
  onProductSelect: (product: Product) => void
}

const benefits = [
  { icon: BadgeCheck, title: 'Гарантия 2 года', text: 'Уверены в качестве каждого изделия' },
  { icon: Truck, title: 'Доставка и сборка', text: 'Бережно привезём и соберём у вас дома' },
  { icon: Sofa, title: 'Живой шоурум', text: 'Можно увидеть, потрогать и выбрать' },
  { icon: CreditCard, title: 'Оплата частями', text: 'Удобная рассрочка без переплат' },
]

export default function HomePage({ onProductSelect }: HomePageProps) {
  return (
    <>
      <section className="relative min-h-[620px] overflow-hidden bg-[#c4b8aa] sm:min-h-[680px]">
        <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=90" alt="Светлая гостиная с натуральной мебелью" className="absolute inset-0 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#211f1a]/65 via-[#211f1a]/30 to-transparent" />
        <div className="page-shell relative flex min-h-[620px] items-center py-16 sm:min-h-[680px]">
          <div className="max-w-[620px] text-white">
            <p className="mb-5 text-[11px] font-medium uppercase tracking-[3px] text-white/75">Дом начинается с деталей</p>
            <h1 className="font-display text-5xl font-medium leading-[1.08] tracking-[-2.8px] sm:text-7xl">Ближе к природе.<br />Ближе к себе.</h1>
            <p className="mt-6 max-w-md text-sm leading-7 text-white/80 sm:text-base">Мебель из натуральных материалов, которая помогает дому стать вашим любимым местом.</p>
            <Link to="/catalog" className="mt-9 inline-flex items-center gap-3 bg-cream px-6 py-4 text-sm font-semibold text-ink transition hover:bg-white">Перейти в каталог <ArrowRight size={17} /></Link>
            <a href="#categories" className="mt-12 flex items-center gap-2 text-xs text-white/70 transition hover:text-white"><ArrowDown size={14} /> Листайте, чтобы вдохновиться</a>
          </div>
        </div>
      </section>

      <section id="categories" className="page-shell py-16 sm:py-24">
        <div className="section-heading">
          <div><p className="eyebrow">Найдите своё</p><h2 className="section-title">Комнаты с характером</h2></div>
          <Link to="/catalog" className="hidden items-center gap-2 text-sm sm:inline-flex">Весь каталог <ArrowRight size={16} /></Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {categories.map((category: Category) => (
            <Link key={category} to={`/catalog?category=${encodeURIComponent(category)}`} className="group relative aspect-[4/5] overflow-hidden bg-sand">
              <img src={`https://images.unsplash.com/${categoryImages[category]}?auto=format&fit=crop&w=700&q=80`} alt={category} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 font-display text-lg font-semibold text-white">{category}</span>
              <span className="absolute bottom-4 right-4 grid h-8 w-8 place-items-center rounded-full border border-white/50 text-white opacity-0 transition group-hover:opacity-100"><ArrowRight size={15} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-[#f0eee9] py-16 sm:py-24">
        <div className="page-shell">
          <div className="section-heading">
            <div><p className="eyebrow">Выбирают чаще</p><h2 className="section-title">Любимые вещи</h2></div>
            <Link to="/catalog" className="hidden items-center gap-2 text-sm sm:inline-flex">Смотреть всё <ArrowRight size={16} /></Link>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-9 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-12 lg:grid-cols-4">
            {products.slice(0, 4).map((product) => <ProductCard key={product.id} product={product} onDetails={onProductSelect} />)}
          </div>
        </div>
      </section>

      <section id="about" className="page-shell grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-2 lg:gap-20">
        <div className="relative aspect-[4/3] overflow-hidden bg-sand">
          <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85" alt="Интерьер с мебелью NordWood" loading="lazy" className="h-full w-full object-cover" />
          <div className="absolute bottom-4 left-4 bg-cream px-4 py-3 text-xs">Натуральные материалы, честный дизайн</div>
        </div>
        <div>
          <p className="eyebrow">Медленнее. Осознаннее. Надолго.</p>
          <h2 className="section-title max-w-lg">Дом — это не просто место. Это чувство.</h2>
          <p className="mt-5 max-w-lg text-sm leading-7 text-muted">Мы выбираем простые формы, тёплые оттенки и материалы, которые со временем становятся только красивее. Каждая вещь NordWood создана, чтобы быть частью вашей жизни долгие годы.</p>
          <a href="#delivery" className="mt-7 inline-flex items-center gap-2 border-b border-ink pb-2 text-sm font-semibold">Узнать о нас <ArrowRight size={15} /></a>
        </div>
      </section>

      <section id="delivery" className="border-y border-black/5 bg-[#f0eee9]">
        <div className="page-shell grid grid-cols-2 gap-x-6 gap-y-10 py-14 sm:grid-cols-4 sm:py-16">
          {benefits.map(({ icon: Icon, title, text }) => <div key={title}>
            <Icon size={24} strokeWidth={1.35} className="text-wood" />
            <h3 className="mt-4 font-display text-sm font-semibold">{title}</h3>
            <p className="mt-2 max-w-[200px] text-xs leading-5 text-muted">{text}</p>
          </div>)}
        </div>
      </section>
    </>
  )
}
