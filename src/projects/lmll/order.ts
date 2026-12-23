import { products, type Product } from './catalog'
export interface Item {
  product: Product
  size: string
  color: string
  quantity: number
}
export function variant(p: Product, size = '', color = ''): Item {
  return {
    product: p,
    size: p.sizes.includes(size) ? size : p.sizes[0],
    color: p.colors.includes(color) ? color : p.colors[0],
    quantity: 1,
  }
}
export const keyOf = (i: Item) => [i.product.slug, i.size, i.color].join('/')
export const money = (cents: number) => 'S/ ' + (cents / 100).toFixed(2)
export function unit({ product: p, size }: Item) {
  return p.price + (p.sizes.length > 1 && size === p.sizes.at(-1) ? 500 : 0)
}
export function quote(items: Item[], coupon: boolean, district: string) {
  const subtotal = items.reduce((acc, i) => acc + unit(i) * i.quantity, 0)
  const discount = coupon ? Math.round(subtotal / 10) : 0
  const shipping =
    !subtotal || subtotal - discount >= 29900
      ? 0
      : district === 'Callao'
        ? 1500
        : district === 'Cusco'
          ? 2500
          : 1200
  const total = subtotal - discount + shipping
  const taxable = Math.round((total * 100) / 118)
  return { subtotal, discount, shipping, total, taxable, tax: total - taxable }
}
export const exampleItems = [variant(products[0]), variant(products[2])]
export const methods = ['Visa •••• 1111', 'Yape', 'Plin']
export const example = {
  items: exampleItems,
  district: 'Miraflores',
  coupon: true,
  method: methods[0],
  invoice: false,
  number: 1,
}
export type Order = typeof example
export const code = (order: Order) => 'LMLL-DEMO' + String(order.number).padStart(4, '0')
