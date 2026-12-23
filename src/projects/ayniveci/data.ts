import type { LocalizedText } from '../../types/project'
export const asset = import.meta.env.BASE_URL + 'ayniveci/'
export const tx = (es: string, en = es): LocalizedText => ({ es, en })
export const tabs = [
  tx('Favores', 'Favors'),
  tx('Servicios', 'Services'),
  tx('Eventos', 'Events'),
  tx('Vecinos', 'Neighbors'),
]
export interface Favor {
  id: number
  author: string
  description: LocalizedText
  place: LocalizedText
  people: number
  reward?: LocalizedText
  mine?: boolean
}
export const favors: Favor[] = [
  {
    id: 1,
    author: 'Andrea R.',
    description: tx(
      '¿Alguien me ayuda a subir una mesa al segundo piso esta tarde?',
      'Could someone help me carry a table upstairs this afternoon?',
    ),
    place: tx('Parque Central, Ate', 'Central Park, Ate'),
    people: 2,
  },
  {
    id: 2,
    author: 'Luis M.',
    description: tx(
      'Necesito una escalera por una hora para colgar unas cortinas.',
      'I need a ladder for an hour to put up some curtains.',
    ),
    place: tx('Santa Clara, Ate'),
    people: 1,
    reward: tx('Una porción de torta', 'A slice of cake'),
  },
]
export const categories = [
  tx('Todos', 'All'),
  tx('Comida', 'Food'),
  tx('Hogar y Oficios', 'Home & trades'),
  tx('Educación', 'Education'),
  tx('Mascotas', 'Pets'),
  tx('Salud y Cuidado', 'Care'),
  tx('Tecnología', 'Technology'),
  tx('Transporte y Mudanza', 'Transport'),
  tx('Belleza y Costura', 'Beauty & sewing'),
  tx('Otros', 'Other'),
]
// A small bilingual subset of the original keyword dictionary for the preview.
const keywords = [
  /panader|pastel|torta|postre|comida|menu|almuerzo|galleta|empanada|bakery|cake|food|lunch|cookie|bread|pizza|panes/,
  /gasfiter|electric|plumb|carpint|carpent|pintur|paint|limpieza|cleaning/,
  /clase|matematic|tutor|ingles|lesson|math|english|refuerzo/,
  /perro|mascota|gato|dog|cat\b|pet\b|veterin/,
  /enferm|cuidado|care|nurs/,
  /comput|celular|laptop|software|tecnic|phone|impresora/,
  /taxi|transporte|mudanza|moving|delivery|reparto/,
  /costura|peluquer|barber|cabello|sewing|hair|confeccion/,
]
export function classify(title: string, info: string) {
  for (const s of [title, info]) {
    const clean = s
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
    const match = keywords.findIndex((re) => re.test(clean))
    if (match >= 0) return match + 1
  }
  return categories.length - 1
}
export interface Listing {
  id: number
  title: LocalizedText
  info: LocalizedText
  category: number
  price: number
  stock?: number
  method: string
  mine?: boolean
}
export const listings: Listing[] = [
  {
    id: 1,
    title: tx('Panadería La Esquina', 'Corner Bakery'),
    info: tx(
      'Pan artesanal recién horneado. Paquete de 6 panes para recoger en Santa Clara.',
      'Fresh artisan bread. Pick up a pack of six rolls in Santa Clara.',
    ),
    category: 1,
    price: 6,
    stock: 12,
    method: 'Yape',
  },
  {
    id: 2,
    title: tx('Gasfitería a domicilio', 'Plumbing at home'),
    info: tx(
      'Reparo fugas y cambio grifos en Ate. Disponible de lunes a sábado.',
      'Leak repairs and faucet replacement in Ate. Available Monday through Saturday.',
    ),
    category: 2,
    price: 35,
    method: 'Plin',
  },
  {
    id: 3,
    title: tx('Clases de matemática', 'Math tutoring'),
    info: tx(
      'Refuerzo de álgebra para secundaria en grupos pequeños.',
      'Small-group algebra lessons for high school students.',
    ),
    category: 3,
    price: 20,
    method: 'Yape',
  },
]
export const money = (price: number) => 'S/ ' + price.toFixed(2)
