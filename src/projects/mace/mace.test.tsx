import { afterEach, beforeAll, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { ProjectViewer } from '../../features/projects/ProjectViewer'
import { PreferencesContext } from '../../hooks/preferences'
import { mace } from './project'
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
      <ProjectViewer project={mace} />
    </PreferencesContext.Provider>,
  )
}
const button = (name: string) => screen.findByRole('button', { name }, { timeout: 3500 })
async function click(name: string) {
  fireEvent.click(await button(name))
}
it('confirma antes de retirar una fila y conserva el evento solo hasta el reinicio', async () => {
  const network = vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('unexpected request'))
  mount()
  await click('Procesos')
  const end = 'Finalizar proceso frozen-app.exe'
  await click(end)
  expect(screen.getByRole('dialog').textContent).toContain('7777')
  await click('Cancelar')
  const input = screen.getByRole('searchbox')
  fireEvent.change(input, { target: { value: '7777' } })
  expect(screen.queryByRole('cell', { name: 'Code.exe' })).toBeNull()
  await click(end)
  await click('Confirmar')
  expect(screen.queryByRole('button', { name: end })).toBeNull()
  await click('Alertas')
  expect(await screen.findByText('Sin alertas activas')).toBeTruthy()
  await click('Caja Negra')
  expect(await screen.findByText(/frozen-app.exe · Finalización simulada/)).toBeTruthy()
  await click('Reiniciar maqueta')
  await click('Procesos')
  expect(await button(end)).toBeTruthy()
  expect(network).not.toHaveBeenCalled()
}, 12000)
it('mantiene Linux en modo consulta, con flujo propio y sin caja negra', async () => {
  mount('en')
  await click('Linux')
  await click('Architecture view')
  await click('View system flow')
  expect(screen.getByRole('dialog').textContent).toContain('From sensor to screen · Linux')
  await click('Close flow')
  await click('Processes')
  expect(await screen.findByRole('cell', { name: 'firefox' })).toBeTruthy()
  expect(screen.queryByRole('button', { name: /End process/ })).toBeNull()
  await click('Black box')
  expect(await screen.findByText('Black box inactive on Linux')).toBeTruthy()
  await click('View history')
  expect(await screen.findAllByRole('img')).toHaveLength(4)
})
it('distingue un hueco de temperatura de un cero y mantiene las 30 lecturas de uso', async () => {
  mount()
  await click('Pausar lecturas')
  await click('CPU')
  await click('Simular desconexión')
  const dots = (name: RegExp) => screen.getByRole('img', { name }).querySelectorAll('circle').length
  expect(dots(/Temperatura CPU · N\/D/)).toBe(29)
  expect(dots(/Uso de CPU/)).toBe(30)
  await click('Simular recuperación')
  expect(dots(/Temperatura CPU/)).toBe(29)
  expect(
    screen
      .getByRole('img', { name: /Temperatura CPU/ })
      .querySelector('path')
      ?.getAttribute('d')
      ?.match(/M/g),
  ).toHaveLength(2)
})
it('permite ajustar y volver a abrir el Micro-HUD sin salir del visor', async () => {
  mount()
  await click('Micro-HUD')
  const slider = await screen.findByRole('slider')
  fireEvent.change(slider, { target: { value: '60' } })
  expect(screen.getByText(/Opacidad del fondo · 60/)).toBeTruthy()
  await click('Cerrar Micro-HUD')
  await click('Mostrar Micro-HUD')
  expect(await button('Mover Micro-HUD con las flechas')).toBeTruthy()
})
it('recorre los ocho pasos aun con Linux seleccionado', async () => {
  mount()
  await click('Linux')
  await click('Recorrido de 60 s')
  await click('Pausar')
  for (const [i, step] of mace.tour.entries()) {
    if (i) await click('Paso siguiente')
    const point = mace.screens
      .find((s) => s.id === step.screenId)!
      .hotspots.find((h) => h.id === step.hotspotId)!
    expect(await button(point.label.es)).toBeTruthy()
  }
  await click('Finalizar')
  expect((await button('Vista Usuario')).getAttribute('aria-pressed')).toBe('true')
}, 12000)
