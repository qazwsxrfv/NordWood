export type Category = 'Диваны' | 'Кровати' | 'Столы' | 'Стулья' | 'Хранение'

export interface Product {
  id: number
  name: string
  category: Category
  price: number
  image: string
  dimensions: string
  description: string
  materials: string
  colors: string[]
  badge?: string
}

export interface CartItem {
  product: Product
  quantity: number
}
