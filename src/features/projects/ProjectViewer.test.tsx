import { afterEach, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { Suspense } from 'react'
import { projects } from '../../projects'
import { technologies, techName } from '../../data/technologies'
import { frames } from '../../components/frames/Frames'
import { PreferencesContext } from '../../hooks/preferences'
import { ViewerContext } from './viewer'
import { ProjectViewer } from './ProjectViewer'
import type { Project } from '../../types/project'
const prefs = { lang: 'es' as const, theme: 'light' as const, setLang: vi.fn(), setTheme: vi.fn() }
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
function unique(ids: string[]) {
  expect(new Set(ids).size).toBe(ids.length)
  expect(ids.every((id) => !!id.trim())).toBe(true)
}
it('valida el registro, las referencias y los pasos del recorrido', () => {
  unique(technologies.map((t) => t.id))
  unique(projects.map((p) => p.id))
  for (const p of projects) {
    expect(frames[p.frame]).toBeDefined()
    unique(p.techIds)
    p.techIds.forEach(techName)
    unique(p.screens.map((s) => s.id))
    unique(p.flows.map((f) => f.id))
    for (const f of p.flows) {
      expect(f.steps.length).toBeGreaterThan(0)
      for (const step of f.steps) if (step.techId) expect(p.techIds).toContain(step.techId)
    }
    for (const s of p.screens) {
      unique(s.hotspots.map((h) => h.id))
      unique(s.hotspots.map((h) => h.anchor))
      for (const h of s.hotspots) {
        for (const tech of h.techIds) expect(p.techIds).toContain(tech)
        if (h.flowId) expect(p.flows.some((f) => f.id === h.flowId)).toBe(true)
      }
    }
    for (const step of p.tour) {
      const s = p.screens.find((item) => item.id === step.screenId)
      expect(s).toBeDefined()
      if (step.hotspotId) expect(s?.hotspots.some((h) => h.id === step.hotspotId)).toBe(true)
    }
  }
})
for (const project of projects)
  for (const page of project.screens) {
    it(project.title + ' / ' + page.id + ' expone un ancla real por punto', async () => {
      const Page = page.component
      const Shell = project.shell ?? (({ children }) => <>{children}</>)
      const { container } = render(
        <PreferencesContext.Provider value={prefs}>
          <ViewerContext.Provider
            value={{
              screen: page,
              architecture: true,
              pause: vi.fn(),
              navigate: vi.fn(),
              showFlow: vi.fn(),
            }}
          >
            <Suspense fallback={null}>
              <Shell>
                <Page />
              </Shell>
            </Suspense>
          </ViewerContext.Provider>
        </PreferencesContext.Provider>,
      )
      for (const point of page.hotspots) {
        const marker = await screen.findByRole(
          'button',
          { name: point.label.es },
          { timeout: 3500 },
        )
        const nodes = [...container.querySelectorAll('[data-hotspot]')].filter(
          (n) => n.getAttribute('data-hotspot') === point.anchor,
        )
        expect(nodes).toHaveLength(1)
        expect(nodes[0].contains(marker)).toBe(true)
      }
    })
  }
const demo = projects.find((p) => p.id === 'vizcash')!
function mount(project: Project = demo) {
  render(
    <PreferencesContext.Provider value={prefs}>
      <ProjectViewer project={project} />
    </PreferencesContext.Provider>,
  )
}
async function click(name: string) {
  fireEvent.click(await screen.findByRole('button', { name }, { timeout: 3000 }))
}
it('simula un ingreso, muestra las capas y permite reiniciar sin llamadas externas', async () => {
  // jsdom has no native dialog lifecycle. Browser checks cover native focus and Escape.
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true
  }
  HTMLDialogElement.prototype.close = function () {
    this.open = false
  }
  const fetchSpy = vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('Unexpected fetch'))
  mount()
  await click('Vista Arquitectura')
  await click('Saldo y tendencia')
  expect(screen.getByRole('dialog').textContent).toContain('Recharts')
  fireEvent.keyDown(document, { key: 'Escape' })
  expect(screen.queryByRole('dialog')).toBeNull()
  await click('Pantalla: Ingresos')
  await click('Guardar Ingreso')
  expect(within(screen.getByRole('dialog')).getByText('WalletRepository')).toBeTruthy()
  await click('Cerrar flujo')
  await click('Ver resumen →')
  expect(await screen.findByText('S/ 4,450.00')).toBeTruthy()
  await click('Reiniciar maqueta')
  expect(await screen.findByText('S/ 4,200.00')).toBeTruthy()
  expect(fetchSpy).not.toHaveBeenCalled()
})
it('cambia la proyección y recorre tarjetas sin alterar el saldo', async () => {
  mount()
  await click('Pantalla: Proyecciones')
  const slider = await screen.findByRole('slider')
  expect(screen.getByRole('status').textContent).toBe('S/ 7,800.00')
  fireEvent.change(slider, { target: { value: '200' } })
  expect(screen.getByRole('status').textContent).toBe('S/ 9,000.00')
  await click('Pantalla: Tarjetas')
  await click('Siguiente tarjeta')
  expect(screen.getByText('**** **** **** 6134')).toBeTruthy()
})
it('permite pausar, recorrer los cinco pasos y salir en el modo inicial', async () => {
  mount()
  await click('Recorrido de 60 s')
  await click('Pausar')
  for (let i = 1; i < demo.tour.length; i++) await click('Paso siguiente')
  expect(await screen.findByText('Carrusel de Tarjetas', { selector: 'h4' })).toBeTruthy()
  await click('Finalizar')
  expect(screen.getByRole('button', { name: 'Vista Usuario' }).getAttribute('aria-pressed')).toBe(
    'true',
  )
})
it('explica el modelo original y desglosa el escenario elegido sin arrastrar ajustes del resumen', async () => {
  mount()
  await click('Pantalla: Proyecciones')
  const slider = await screen.findByRole('slider')
  fireEvent.click(screen.getByText('¿Cómo calcula Vizcash las proyecciones?'))
  expect(screen.getByRole('link', { name: /Ver el cálculo/ }).getAttribute('href')).toContain(
    '/Vizcash/blob/mango-salado/src/modules/proyecciones/domain/services/proyeccionPredictivaService.ts',
  )
  expect(screen.getByText('S/ 600.00 × 6 meses')).toBeTruthy()
  fireEvent.change(slider, { target: { value: '200' } })
  expect(screen.getByText('S/ 800.00 × 6 meses')).toBeTruthy()
  expect(screen.getByText('S/ 4,800.00', { selector: 'dd' })).toBeTruthy()
  await click('Pantalla: Resumen')
  fireEvent.click(await screen.findByRole('button', { name: /En 3 meses/i }))
  expect(await screen.findByText('S/ 600.00 × 3 meses')).toBeTruthy()
  expect(screen.getByRole('status').textContent).toBe('S/ 6,000.00')
})
