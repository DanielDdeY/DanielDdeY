import { afterEach, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { PreferencesContext } from '../../hooks/preferences'
import { ProjectViewer } from '../../features/projects/ProjectViewer'
import { lmll } from './project'
import { exampleItems, quote, variant } from './order'
import { products } from './catalog'
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
function mount(lang: 'es' | 'en' = 'es') {
  render(
    <PreferencesContext.Provider
      value={{ lang, theme: 'light', setLang: vi.fn(), setTheme: vi.fn() }}
    >
      <ProjectViewer project={lmll} />
    </PreferencesContext.Provider>,
  )
}
async function click(name: string | RegExp) {
  fireEvent.click(await screen.findByRole('button', { name }, { timeout: 3500 }))
}
it('cotiza en céntimos y aplica el umbral de envío al subtotal descontado', () => {
  expect(quote(exampleItems, true, 'Miraflores')).toEqual({
    subtotal: 13980,
    discount: 1398,
    shipping: 1200,
    total: 13782,
    taxable: 11680,
    tax: 2102,
  })
  const items = [{ ...variant(products[6]), quantity: 2 }]
  expect(quote(items, false, 'Callao').shipping).toBe(0)
  expect(quote(items, true, 'Callao').shipping).toBe(1500)
  expect(quote(items, true, 'Cusco').shipping).toBe(2500)
})
it('conserva talla, color e importe después de un rechazo y refleja la venta en el panel', async () => {
  const network = vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('Unexpected request'))
  mount()
  await screen.findByRole('button', { name: 'Camisa de lino' })
  for (const [name, value] of [
    ['Color', 'Celeste'],
    ['Talla', 'XL'],
  ])
    fireEvent.change(screen.getByRole('combobox', { name }), { target: { value } })
  expect(screen.getByRole('status').textContent).toContain('2 productos')
  await click('Camisa de lino')
  await click('Agregar a la bolsa')
  expect(await screen.findByText(/Celeste · Talla XL · 1 × S\/ 56.50/)).toBeTruthy()
  await click(/Aplicar LMLL10/)
  await click('Finalizar compra')
  await click('Yape')
  await click('Simular rechazo')
  expect(screen.getByRole('alert').textContent).toContain('Pago rechazado')
  expect(screen.getByRole('button', { name: 'Mi bolsa, 1' })).toBeTruthy()
  await click('Simular pago · S/ 62.85')
  expect(await screen.findByText('Boleta B001-000002')).toBeTruthy()
  expect(screen.getByText('Yape · Miraflores')).toBeTruthy()
  expect(screen.getByText('S/ 62.85')).toBeTruthy()
  await click('Ver seguimiento')
  await click('Simular despacho')
  await click('Simular entrega')
  expect(screen.getByText('Entregado').getAttribute('aria-current')).toBe('step')
  await click('Pantalla: Reclamaciones')
  await click('Queja')
  await click('Simular registro')
  expect(screen.getByRole('status').textContent).toContain('REC-DEMO-1')
  await click('Comparar permisos')
  expect(await screen.findByText('Mis pedidos')).toBeTruthy()
  expect(screen.queryByText('Ventas de hoy')).toBeNull()
  await click('Administrador')
  expect(screen.getByText('S/ 200.67')).toBeTruthy()
  await click('Reiniciar maqueta')
  expect(await screen.findByText('18 productos')).toBeTruthy()
  expect(network).not.toHaveBeenCalled()
}, 15000)
it('presenta la reversión y el flujo aprobado en inglés con una bolsa de ejemplo', async () => {
  // jsdom does not implement the native dialog lifecycle.
  HTMLDialogElement.prototype.showModal ??= function () {
    this.open = true
  }
  HTMLDialogElement.prototype.close ??= function () {
    this.open = false
  }
  mount('en')
  await click('Architecture view')
  await click('Screen: Payment')
  await click('Invoice')
  await click('Plin')
  await click('Simulate decline')
  expect(within(screen.getByRole('dialog')).getByText('ROLLBACK')).toBeTruthy()
  await click('Close flow')
  await click('Simulate payment · S/ 137.82')
  expect(within(screen.getByRole('dialog')).getByText('POST /api/checkout')).toBeTruthy()
  await click('Close flow')
  expect(await screen.findByText('Invoice F001-000002')).toBeTruthy()
  expect(screen.getByText('Plin · Miraflores')).toBeTruthy()
})
it('recorre las ocho paradas y conserva el total de ejemplo', async () => {
  mount()
  await click('Recorrido de 60 s')
  await click('Pausar')
  for (const [index, step] of lmll.tour.entries()) {
    if (index) await click('Paso siguiente')
    const page = lmll.screens.find((p) => p.id === step.screenId)!
    const point = page.hotspots.find((h) => h.id === step.hotspotId)!
    expect(await screen.findByRole('button', { name: point.label.es })).toBeTruthy()
    if (['bag', 'checkout', 'receipt'].includes(page.id))
      expect(screen.getByText('S/ 137.82', { selector: 'strong' })).toBeTruthy()
  }
  await click('Finalizar')
  expect(screen.getByRole('button', { name: 'Vista Usuario' }).getAttribute('aria-pressed')).toBe(
    'true',
  )
}, 12000)
