import { lazy } from 'react'
import { ShoppingBag } from 'lucide-react'
import type { Project, Hotspot, LocalizedText, FlowStep } from '../../types/project'
const tx = (es: string, en: string) => ({ es, en })
const point = (
  id: string,
  label: LocalizedText,
  techIds: string[],
  explanation: LocalizedText,
  realWorld: LocalizedText,
  flowId?: string,
): Hotspot => ({
  id,
  anchor: id,
  label,
  techIds,
  explanation,
  realWorld,
  flowId,
})
const step = (
  techId: string,
  layer: LocalizedText,
  label: string,
  description: LocalizedText,
): FlowStep => ({ techId, layer, label: tx(label, label), description })
const checkoutSteps = [
  step(
    'angular',
    tx('Interfaz', 'Interface'),
    'Angular 21',
    tx(
      'Spring Boot 4 sirve la tienda compilada y la API desde localhost:8080. Angular reúne variantes, cantidades y datos del pedido.',
      'Spring Boot 4 serves the compiled store and API at localhost:8080. Angular collects variants, quantities and order details.',
    ),
  ),
  step(
    'spring-boot',
    tx('Petición', 'Request'),
    'POST /api/checkout',
    tx(
      'La tienda envía una solicitud de compra. Una clave opcional de idempotencia permite identificar los reintentos de una misma operación.',
      'The store submits the order. An optional idempotency key identifies retries of the same purchase.',
    ),
  ),
  step(
    'security',
    tx('Identidad', 'Identity'),
    'JWT',
    tx(
      'Spring Security valida el token antes de llegar al controlador. El comprador se identifica por su sesión autenticada.',
      'Spring Security validates the token before the controller runs. The authenticated identity determines the buyer.',
    ),
  ),
  step(
    'java',
    tx('Servicio', 'Service'),
    'CheckoutService',
    tx(
      'El servidor consulta los precios por variante, valida el cupón y calcula envío e IGV. El importe que muestra el navegador no decide cuánto cobrar.',
      'The server looks up variant prices, validates the coupon and calculates shipping and tax. The displayed amount does not determine the charge.',
    ),
  ),
  step(
    'jpa',
    tx('Reserva', 'Reservation'),
    'Hibernate · @Version',
    tx(
      'La transacción descuenta existencias. Si otra operación modificó la misma variante, el control de versión detecta el conflicto y la API devuelve 409.',
      'The transaction reserves inventory. If another purchase changed that variant, version checking detects the conflict and the API returns 409.',
    ),
  ),
]
export const lmll: Project = {
  id: 'lmll',
  title: 'La Moda te Llama',
  icon: ShoppingBag,
  frame: 'browser',
  order: 2,
  repoUrl: 'https://github.com/u23318247/DW_Integrado-G2/tree/main/ProyectoDWI-LMLL',
  tagline: tx('Tienda en línea de streetwear peruano', 'Online store for Peruvian streetwear'),
  description: tx(
    'Proyecto full stack en equipo. Spring Boot 4 sirve Angular 21 y la API REST desde una sola aplicación. Durante la compra, el backend recalcula el importe, reserva existencias y registra el pedido en PostgreSQL.',
    'Full-stack team project. Spring Boot 4 serves Angular 21 and the REST API from one application. At checkout, the backend recalculates the total, reserves stock and records the order in PostgreSQL.',
  ),
  limits: [
    tx(
      'La pasarela también es simulada en el proyecto original. Esta recreación en React usa variantes seleccionadas, pedidos ficticios y comprobantes de muestra. No procesa pagos ni genera PDF.',
      'The original project also simulates payments. This React recreation uses selected variants, fictional orders and sample receipts. It processes no payments and generates no PDFs.',
    ),
    tx(
      'Los cambios se descartan al salir. El selector de roles solo ilustra permisos. La maqueta no inicia sesiones, modifica inventario ni envía reclamaciones.',
      'Changes are discarded when you leave. The role selector illustrates permissions only. The demo does not sign users in, change inventory or submit complaints.',
    ),
  ],
  techIds: [
    'angular',
    'spring-boot',
    'postgresql',
    'java',
    'typescript',
    'security',
    'jwt',
    'google',
    'jpa',
    'hibernate',
    'bootstrap',
  ],
  shell: lazy(() => import('./Shell')),
  screens: [
    {
      id: 'catalog',
      title: tx('Catálogo', 'Catalog'),
      component: lazy(() => import('./screens/Catalog')),
      hotspots: [
        point(
          'filters',
          tx('Filtros del catálogo', 'Catalog filters'),
          ['angular', 'typescript'],
          tx(
            'Combina categoría, talla y color para encontrar una prenda.',
            'Combine category, size and color to find a product.',
          ),
          tx(
            'Angular almacena el resultado de GET /api/productos, filtra en el navegador y sincroniza los filtros del catálogo original con la URL. La maqueta añade talla y color a la búsqueda.',
            'Angular caches GET /api/productos, filters in the browser and syncs the original filters with the URL. The demo also filters by size and color.',
          ),
        ),
        point(
          'collection',
          tx('Catálogo y API', 'Catalog and API'),
          ['angular', 'spring-boot'],
          tx(
            'La cuadrícula muestra los precios base y los colores de cada prenda.',
            'The grid shows base prices and colors for each product.',
          ),
          tx(
            'Spring Boot sirve las rutas de Angular y los datos del catálogo desde el mismo puerto. La ficha completa se consulta al abrir un producto.',
            'Spring Boot serves Angular routes and catalog data on the same port. Opening a product loads its full details.',
          ),
          'store',
        ),
        point(
          'account',
          tx('Acceso con Google', 'Google sign-in'),
          ['google', 'security', 'jwt'],
          tx(
            'El icono abre un perfil de ejemplo para explorar los permisos.',
            'The icon opens a sample account to explore permissions.',
          ),
          tx(
            'Si Google está configurado, POST /api/auth/google verifica la credencial de Google y devuelve un JWT de la tienda. Las nuevas cuentas reciben el rol de cliente.',
            'When Google is enabled, POST /api/auth/google validates the Google credential and returns the store’s JWT. New accounts receive the customer role.',
          ),
        ),
      ],
    },
    {
      id: 'product',
      title: tx('Producto', 'Product'),
      component: lazy(() => import('./screens/Product')),
      hotspots: [
        point(
          'variants',
          tx('Stock por variante', 'Stock by variant'),
          ['angular', 'jpa'],
          tx(
            'Elige talla y color. La talla más grande de cada serie tiene un recargo de S/ 5.',
            'Choose a size and color. The largest size in each range costs S/ 5 extra.',
          ),
          tx(
            'GET /api/productos/{id}/ficha devuelve las variantes. Cada una tiene su propio identificador, stock y precio adicional. El servidor vuelve a validarlos al comprar.',
            'GET /api/productos/{id}/ficha returns variants. Each has its own ID, inventory and surcharge. The server checks these values again at checkout.',
          ),
        ),
      ],
    },
    {
      id: 'bag',
      title: tx('Bolsa', 'Bag'),
      component: lazy(() => import('./screens/Bag')),
      hotspots: [
        point(
          'quote',
          tx('Cotización del pedido', 'Order quote'),
          ['angular', 'spring-boot'],
          tx(
            'Prueba LMLL10. Si el importe con descuento alcanza S/ 299, el envío es gratis. El precio ya incluye IGV.',
            'Try LMLL10. Shipping is free when the discounted amount reaches S/ 299. Prices include VAT.',
          ),
          tx(
            'POST /api/checkout/cotizar calcula el precio por variante y la tarifa por distrito. El servidor divide el total entre 1,18 para hallar la base imponible.',
            'POST /api/checkout/cotizar computes variant prices and district rates. The server divides the total by 1.18 to find the taxable amount.',
          ),
        ),
      ],
    },
    {
      id: 'checkout',
      title: tx('Pago', 'Payment'),
      component: lazy(() => import('./screens/Checkout')),
      hotspots: [
        point(
          'payment',
          tx('Pago y reserva de stock', 'Payment and inventory'),
          ['spring-boot', 'security', 'jpa', 'postgresql'],
          tx(
            'Simula un pago o un rechazo para ver cómo cambia el flujo de compra.',
            'Simulate a payment or a decline to compare the checkout paths.',
          ),
          tx(
            'CheckoutService reserva las unidades dentro de una transacción. Si la pasarela de prueba rechaza el pago, se revierte la reserva y el comprador puede reintentar.',
            'CheckoutService reserves inventory in a transaction. If the test gateway declines the payment, the reservation rolls back and the customer can retry.',
          ),
          'checkout',
        ),
      ],
    },
    {
      id: 'receipt',
      title: tx('Comprobante', 'Receipt'),
      component: lazy(() => import('./screens/Receipt')),
      hotspots: [
        point(
          'document',
          tx('Boleta o factura', 'Receipt or invoice'),
          ['java', 'postgresql'],
          tx(
            'La serie B001 corresponde a boletas y F001 a facturas. Aquí se muestra una vista previa.',
            'B001 identifies receipts and F001 identifies invoices. This is a preview.',
          ),
          tx(
            'Al aprobarse el pago se guardan el pedido y la venta. El PDF se obtiene por separado en GET /api/comprobantes/{ventaId}/pdf, con acceso para el titular o personal autorizado.',
            'Approval saves the order and sale. GET /api/comprobantes/{ventaId}/pdf separately serves the PDF to its owner or authorized staff.',
          ),
          'checkout',
        ),
      ],
    },
    {
      id: 'tracking',
      title: tx('Seguimiento', 'Tracking'),
      component: lazy(() => import('./screens/Tracking')),
      hotspots: [
        point(
          'tracking',
          tx('Seguimiento público', 'Public tracking'),
          ['spring-boot', 'postgresql'],
          tx(
            'Un código identifica la compra y permite ver las tres etapas de entrega.',
            'A code identifies the purchase and shows the three delivery stages.',
          ),
          tx(
            'GET /api/seguimiento/{codigo} expone el progreso sin iniciar sesión. El cambio de estado corresponde al personal autorizado. El repartidor valida la entrega con un PIN.',
            'GET /api/seguimiento/{codigo} exposes progress without sign-in. Authorized staff update the status. The courier checks a delivery PIN.',
          ),
        ),
      ],
    },
    {
      id: 'claims',
      title: tx('Reclamaciones', 'Complaints'),
      component: lazy(() => import('./screens/Claims')),
      hotspots: [
        point(
          'claim',
          tx('Registro y consulta', 'Filing and lookup'),
          ['spring-boot', 'jpa'],
          tx(
            'Elige un caso ficticio y genera la constancia de ejemplo.',
            'Choose a fictional case and generate a sample record.',
          ),
          tx(
            'POST /api/reclamaciones registra el caso. El cliente puede consultar su estado con un código y el personal autorizado responde desde el panel.',
            'POST /api/reclamaciones records the case. Customers can look it up by code and authorized staff respond from the dashboard.',
          ),
        ),
      ],
    },
    {
      id: 'account',
      title: tx('Cuenta y panel', 'Account & admin'),
      component: lazy(() => import('./screens/Account')),
      hotspots: [
        point(
          'roles',
          tx('Autorización por roles', 'Role-based access'),
          ['security', 'jwt'],
          tx(
            'Cambia entre cliente y administrador para comparar las vistas con datos de ejemplo.',
            'Switch between customer and administrator to compare views using sample data.',
          ),
          tx(
            'Spring Security comprueba los permisos de cada solicitud. El resumen de GET /api/admin/dashboard está reservado a administradores y vendedores. Almacén y reparto tienen funciones específicas.',
            'Spring Security checks permissions on each request. GET /api/admin/dashboard is restricted to administrators and sales staff. Warehouse staff and couriers have distinct duties.',
          ),
        ),
      ],
    },
  ],
  flows: [
    {
      id: 'store',
      title: tx('Una aplicación en localhost:8080', 'One application on localhost:8080'),
      steps: [
        step(
          'spring-boot',
          tx('Servidor', 'Server'),
          'Spring Boot 4',
          tx(
            'Un proceso atiende las rutas de la tienda, del panel y de la API.',
            'One process handles storefront, dashboard and API routes.',
          ),
        ),
        step(
          'angular',
          tx('Interfaz', 'Interface'),
          '/productos · /pago · /admin',
          tx(
            'El servidor entrega la aplicación compilada. Angular decide qué vista mostrar según la URL.',
            'The server delivers the built app. Angular uses the URL to select the view.',
          ),
        ),
        step(
          'security',
          tx('API REST', 'REST API'),
          '/api/*',
          tx(
            'El catálogo es público. Las operaciones privadas requieren un JWT válido y los permisos correspondientes.',
            'The catalog is public. Private operations require a valid JWT and appropriate permissions.',
          ),
        ),
        step(
          'jpa',
          tx('Persistencia', 'Persistence'),
          'Hibernate',
          tx(
            'Los repositorios consultan entidades y sus variantes.',
            'Repositories query entities and their variants.',
          ),
        ),
        step(
          'postgresql',
          tx('Base de datos', 'Database'),
          'LLAMABD',
          tx(
            'La base relacional guarda productos, existencias, pedidos y ventas.',
            'The relational database stores products, stock, orders and sales.',
          ),
        ),
      ],
    },
    {
      id: 'checkout',
      title: tx('Pagar un pedido', 'Pay for an order'),
      steps: [
        ...checkoutSteps,
        step(
          'postgresql',
          tx('Confirmación', 'Confirmation'),
          'LLAMABD',
          tx(
            'Con la aprobación simulada se confirman juntos el stock, el pedido pagado y la venta con su serie de comprobante.',
            'Simulated approval commits the stock update, paid order and sale with its document number together.',
          ),
        ),
        step(
          'java',
          tx('Comprobante', 'Receipt'),
          'PDF',
          tx(
            'Tras confirmar la transacción se solicita el envío por correo. El cliente también puede descargar el PDF desde su cuenta.',
            'After the transaction commits, the server requests email delivery. The customer can also download the PDF from their account.',
          ),
        ),
      ],
    },
    {
      id: 'rollback',
      title: tx('Pago rechazado y reversión', 'Declined payment and rollback'),
      steps: [
        ...checkoutSteps.slice(-2),
        step(
          'spring-boot',
          tx('Pasarela de prueba', 'Test gateway'),
          'HTTP 402',
          tx(
            'La autorización falla. El servicio interrumpe la compra antes de guardar el pedido.',
            'Authorization fails. The service stops checkout before saving an order.',
          ),
        ),
        step(
          'postgresql',
          tx('Reversión', 'Reversal'),
          'ROLLBACK',
          tx(
            'La transacción se revierte. El stock queda como estaba y no se emite comprobante.',
            'The transaction rolls back. Inventory is unchanged and no receipt is issued.',
          ),
        ),
      ],
    },
  ],
  tour: [
    {
      screenId: 'catalog',
      hotspotId: 'collection',
      text: tx(
        'La tienda y la API comparten servidor. Abre el punto del catálogo para ver la arquitectura.',
        'The store and API share a server. Open the catalog marker to explore the architecture.',
      ),
    },
    {
      screenId: 'product',
      hotspotId: 'variants',
      text: tx(
        'Cada combinación de talla y color identifica una variante con precio y stock propios.',
        'Each size and color combination identifies a variant with its own price and stock.',
      ),
    },
    {
      screenId: 'bag',
      hotspotId: 'quote',
      text: tx(
        'El envío depende del distrito y del importe después de aplicar el cupón.',
        'Shipping depends on the district and the discounted amount.',
      ),
    },
    {
      screenId: 'checkout',
      hotspotId: 'payment',
      text: tx(
        'Spring valida el pedido y reserva stock. Si el pago simulado falla, revierte la reserva.',
        'Spring validates the order and reserves stock. A declined test payment reverses the reservation.',
      ),
    },
    {
      screenId: 'receipt',
      hotspotId: 'document',
      text: tx(
        'El pedido aprobado genera un comprobante. El IGV ya está incluido en el total.',
        'An approved order generates a receipt. The total already includes VAT.',
      ),
    },
    {
      screenId: 'tracking',
      hotspotId: 'tracking',
      text: tx(
        'El código permite seguir el pedido desde el pago hasta la entrega.',
        'The code tracks an order from payment through delivery.',
      ),
    },
    {
      screenId: 'claims',
      hotspotId: 'claim',
      text: tx(
        'El Libro de Reclamaciones entrega un código para consultar el caso.',
        'The complaints book issues a code to check the case.',
      ),
    },
    {
      screenId: 'account',
      hotspotId: 'roles',
      text: tx(
        'Alterna entre cliente y administrador. En el sistema original, Spring Security controla el acceso.',
        'Switch between customer and administrator. Spring Security enforces access in the original app.',
      ),
    },
  ],
}
