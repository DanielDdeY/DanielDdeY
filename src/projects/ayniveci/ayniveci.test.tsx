import { afterEach, beforeAll, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { ProjectViewer } from '../../features/projects/ProjectViewer'
import { PreferencesContext } from '../../hooks/preferences'
import { ayniveci } from './project'
beforeAll(() => {
  HTMLDialogElement.prototype.showModal ??= function () {
    this.open = true
  }
  HTMLDialogElement.prototype.close ??= function () {
    this.open = false
  }
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
function mount(lang: 'es' | 'en' = 'es') {
  render(
    <PreferencesContext.Provider
      value={{ lang, theme: 'light', setLang: vi.fn(), setTheme: vi.fn() }}
    >
      <ProjectViewer project={ayniveci} />
    </PreferencesContext.Provider>,
  )
}
const button = (name: string) => screen.findByRole('button', { name }, { timeout: 3500 })
async function click(name: string) {
  fireEvent.click(await button(name))
}

it('conserva la respuesta al cambiar de pestaña y borra los datos al reiniciar', async () => {
  const network = vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('unexpected request'))
  mount()
  await click('Pedir ayuda')
  const field = await screen.findByRole('textbox', { name: /Descripción/ })
  fireEvent.change(field, { target: { value: '  ' } })
  expect((await button('Publicar')).hasAttribute('disabled')).toBe(true)
  const message = 'Necesito un taladro por la tarde'
  fireEvent.change(field, { target: { value: message } })
  await click('Publicar')
  expect(await screen.findByText(message)).toBeTruthy()
  await click('Simular respuesta de un vecino')
  await click('Eventos')
  await click('Favores')
  await click('Confirmar ayuda')
  expect(screen.getByText(/Ayuda confirmada/)).toBeTruthy()
  await click('Reiniciar maqueta')
  await button('Pedir ayuda')
  expect(screen.queryByText(message)).toBeNull()
  expect(network).not.toHaveBeenCalled()
}, 12000)
it('clasifica la venta y muestra su flujo y el stock publicado', async () => {
  mount()
  await click('Servicios')
  await click('Publicar un negocio')
  await click('Vender')
  expect(screen.getByDisplayValue('Tortas caseras')).toBeTruthy()
  expect(screen.getByText('Comida')).toBeTruthy()
  fireEvent.change(screen.getByRole('spinbutton', { name: /Stock/ }), { target: { value: '8' } })
  await click('Vista Arquitectura')
  await click('Publicar')
  const flow = await screen.findByRole('dialog')
  expect(flow.textContent).toContain('Cloud Firestore')
  expect(flow.textContent).toContain('Cloud Storage')
  await click('Cerrar flujo')
  await click('Ver solicitudes')
  expect(screen.getByRole('dialog').textContent).toContain('Stock8')
}, 12000)
it('permite personalizar a Inti en inglés y mantiene el accesorio', async () => {
  mount('en')
  await click('Home')
  fireEvent.click(await screen.findByRole('button', { name: /Visit my guinea pig/ }))
  await click('Party')
  await click('Back to Community')
  await click('Home')
  fireEvent.click(await screen.findByRole('button', { name: /Visit my guinea pig/ }))
  expect((await button('Party')).getAttribute('aria-pressed')).toBe('true')
}, 12000)
it('recorre los siete pasos de la guía', async () => {
  mount()
  await click('Recorrido de 60 s')
  await click('Pausar')
  for (const [i, step] of ayniveci.tour.entries()) {
    if (i) await click('Paso siguiente')
    const point = ayniveci.screens
      .find((s) => s.id === step.screenId)!
      .hotspots.find((h) => h.id === step.hotspotId)!
    expect(await button(point.label.es)).toBeTruthy()
  }
  await click('Finalizar')
  expect((await button('Vista Usuario')).getAttribute('aria-pressed')).toBe('true')
}, 12000)
