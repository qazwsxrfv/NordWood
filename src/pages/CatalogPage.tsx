import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { categories, products } from '../data/products'
import type { Product } from '../types'

interface CatalogPageProps {
  onProductSelect: (product: Product) => void
}

export default function CatalogPage({ onProductSelect }: CatalogPageProps) {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeCategory = searchParams.get('category') ?? 'Все'
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('popular')
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  const filteredProducts = useMemo(() => {
    const result = products.filter((product) =>
      (activeCategory === 'Все' || product.category === activeCategory) &&
      product.name.toLocaleLowerCase('ru').includes(query.trim().toLocaleLowerCase('ru')),
    )
    if (sort === 'asc') result.sort((a, b) => a.price - b.price)
    if (sort === 'desc') result.sort((a, b) => b.price - a.price)
    return result
  }, [activeCategory, query, sort])

  const setCategory = (category: string) => {
    const next = new URLSearchParams(searchParams)
    if (category === 'Все') next.delete('category')
    else next.set('category', category)
    setSearchParams(next)
  }

  return (
    <section className="page-shell min-h-[65vh] py-10 sm:py-16">
      <div className="mb-9 border-b border-black/10 pb-8 sm:mb-12">
        <p className="eyebrow">Продумано для жизни</p>
        <h1 className="font-display text-4xl font-semibold tracking-[-1.7px] sm:text-5xl">Каталог мебели</h1>
        <p className="mt-3 max-w-xl text-sm leading-6 text-muted">Вещи, которые остаются с вами надолго — в спокойных формах и натуральных материалах.</p>
      </div>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        <aside className={`lg:sticky lg:top-28 lg:block lg:w-[190px] lg:shrink-0 ${mobileFiltersOpen ? 'block' : 'hidden'}`}>
          <div className="flex items-center justify-between lg:mb-5"><p className="eyebrow !mb-0">Категории</p><button className="lg:hidden" onClick={() => setMobileFiltersOpen(false)} aria-label="Скрыть фильтры"><X size={18} /></button></div>
          <div className="mt-4 flex flex-wrap gap-2 lg:flex-col lg:items-start lg:gap-3">
            {['Все', ...categories].map((category) => <button key={category} onClick={() => setCategory(category)} className={`rounded-full border px-3 py-2 text-xs transition lg:rounded-none lg:border-0 lg:px-0 lg:py-0 lg:text-sm ${activeCategory === category ? 'border-ink bg-ink text-white lg:bg-transparent lg:font-semibold lg:text-ink' : 'border-black/10 text-muted hover:text-ink'}`}>{category}</button>)}
          </div>
        </aside>
        <div className="min-w-0 flex-1">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <div className="relative min-w-[190px] flex-1 sm:max-w-xs">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Найти мебель" aria-label="Поиск по названию" className="form-input !pl-10" />
            </div>
            <button onClick={() => setMobileFiltersOpen((open) => !open)} className="inline-flex h-11 items-center gap-2 border border-black/10 px-3 text-xs lg:hidden"><SlidersHorizontal size={15} /> Категории</button>
            <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Сортировка" className="h-11 max-w-[190px] flex-1 border border-black/10 bg-transparent px-3 text-xs outline-none focus:border-ink sm:flex-none">
              <option value="popular">Сначала популярные</option>
              <option value="asc">Сначала дешевле</option>
              <option value="desc">Сначала дороже</option>
            </select>
            <span className="hidden text-xs text-muted sm:inline">{filteredProducts.length} товаров</span>
          </div>
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-x-3 gap-y-9 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-12 xl:grid-cols-3">
              {filteredProducts.map((product) => <ProductCard key={product.id} product={product} onDetails={onProductSelect} />)}
            </div>
          ) : (
            <div className="grid min-h-[280px] place-items-center border border-dashed border-black/15 text-center">
              <div><p className="font-display text-xl font-semibold">Ничего не нашлось</p><p className="mt-2 text-sm text-muted">Попробуйте изменить запрос или выбрать другую категорию.</p><button onClick={() => { setQuery(''); setCategory('Все') }} className="mt-4 text-sm underline underline-offset-4">Сбросить фильтры</button></div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
