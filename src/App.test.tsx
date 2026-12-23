import { afterEach, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import App from './App'
import { profile } from './data/profile'
import { projects } from './projects'
import { techName } from './data/technologies'
import { existsSync } from 'node:fs'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  localStorage.clear()
  window.history.replaceState(null, '', '/')
})

it('presenta el correo y omite el CV en ambos idiomas', () => {
  render(<App />)
  expect(screen.getByRole('link', { name: 'Escríbeme' }).getAttribute('href')).toBe(
    'mailto:' + profile.email,
  )
  expect(screen.getByText(/7.º ciclo/)).toBeTruthy()
  expect(document.body.textContent).not.toMatch(/\bCV\b|currículum/i)
  fireEvent.click(screen.getByRole('button', { name: 'EN · Switch to English' }))
  expect(screen.getByRole('link', { name: 'Email me' }).getAttribute('href')).toBe(
    'mailto:' + profile.email,
  )
  expect(document.body.textContent).not.toMatch(/\bCV\b|résumé/i)
  expect(document.querySelector('a[href$=".pdf"]')).toBeNull()
})

it('omite los textos vacíos de la trayectoria y la presentación en ambos idiomas', () => {
  render(<App />)
  for (const lang of ['es', 'en'] as const) {
    if (lang === 'en')
      fireEvent.click(screen.getByRole('button', { name: 'EN · Switch to English' }))
    expect(document.documentElement.lang).toBe(lang)
    for (const node of document.querySelectorAll('.timeline article, .timeline h3, #about p')) {
      expect(node.textContent?.trim()).toBeTruthy()
    }
  }
})

it('recupera el idioma y el tema después de volver a entrar', () => {
  localStorage.setItem('di-theme', 'light')
  const first = render(<App />)
  fireEvent.click(screen.getByRole('button', { name: 'Activar modo oscuro' }))
  fireEvent.click(screen.getByRole('button', { name: 'EN · Switch to English' }))
  first.unmount()
  render(<App />)
  expect(document.documentElement.lang).toBe('en')
  expect(document.documentElement.dataset.theme).toBe('dark')
  expect(screen.getByRole('button', { name: 'Use light mode' })).toBeTruthy()
})

it('funciona con el almacenamiento bloqueado', () => {
  const blocked = () => {
    throw new DOMException('blocked', 'SecurityError')
  }
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked)
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked)
  render(<App />)
  fireEvent.click(screen.getByRole('button', { name: 'EN · Switch to English' }))
  expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('Backend developer')
})

it('cada insignia local tiene una verificación individual en Credly', () => {
  render(<App />)
  expect(new Set(profile.badges.map((b) => b.id)).size).toBe(3)
  for (const b of profile.badges) {
    expect(existsSync('public/badges/' + b.image + '.png')).toBe(true)
    expect(
      screen.getByRole('link', { name: 'Verificar en Credly · ' + b.title }).getAttribute('href'),
    ).toBe('https://www.credly.com/badges/' + b.id + '/public_url')
  }
})

it('enlaza todas las fichas con identificadores únicos', () => {
  render(<App />)
  expect(new Set(projects.map((p) => p.id)).size).toBe(projects.length)
  for (const p of projects)
    expect(screen.getByRole('heading', { name: p.title }).closest('a')?.hash).toBe(
      '#/projects/' + p.id,
    )
})

it.each(projects)('abre directamente $title y permite volver', async (p) => {
  window.history.replaceState(null, '', '/#/projects/' + p.id)
  render(<App />)
  expect(await screen.findByRole('heading', { name: p.title })).toBeTruthy()
  expect(document.title).toContain(p.title)
  const tags = Array.from(
    document.querySelectorAll('.detail > .tags li'),
    (item) => item.textContent,
  )
  expect(tags).toEqual(p.techIds.map(techName))
  fireEvent.click(screen.getByRole('link', { name: 'Volver a proyectos' }))
  expect(await screen.findByText('Proyectos destacados')).toBeTruthy()
  expect(document.activeElement?.id).toBe('work')
})
it('limita la portada al perfil del README en español e inglés', () => {
  render(<App />)
  for (const name of ['Tecnologías', 'Technologies']) {
    const stack = within(screen.getByRole('region', { name }))
    expect(
      stack
        .getAllByRole('group')
        .slice(0, 5)
        .map((group) =>
          within(group)
            .getAllByRole('button')
            .map((button) => button.textContent),
        ),
    ).toEqual([
      ['Java'],
      ['C', 'Rust'],
      ['React', 'JavaScript'],
      ['Cassandra', 'SQLite'],
      ['Linux', 'Git', 'GitHub'],
    ])
    expect(document.body.textContent).not.toMatch(/Firebase|TypeScript|JavaFX|Spring Boot|React 19/)
    if (name === 'Tecnologías')
      fireEvent.click(screen.getByRole('button', { name: 'EN · Switch to English' }))
  }
})
it('relaciona el perfil y los proyectos en ambos sentidos y permite borrar la selección', () => {
  render(<App />)
  const stack = within(screen.getByRole('region', { name: 'Tecnologías' }))
  const button = (name: string) => stack.getByRole('button', { name })
  const matches = () =>
    stack
      .getAllByRole('button')
      .filter((b) => b.dataset.match === 'true')
      .map((b) => b.textContent)
  fireEvent.click(button('Java'))
  expect(matches()).toEqual(['MACE', 'La Moda te Llama'])
  fireEvent.click(button('Vizcash Nacional'))
  expect(matches()).toEqual(['React', 'Git', 'GitHub'])
  fireEvent.click(button('Linux'))
  expect(matches()).toEqual(['MACE'])
  fireEvent.click(button('GitHub'))
  expect(matches()).toEqual(
    projects.filter((p) => p.repoUrl?.startsWith('https://github.com/')).map((p) => p.title),
  )
  fireEvent.click(button('Rust'))
  expect(matches()).toEqual([])
  expect(stack.getByRole('status').textContent).toContain('No aparece')
  fireEvent.keyDown(button('Rust'), { key: 'Escape' })
  expect(button('Rust').getAttribute('aria-pressed')).toBe('false')
  fireEvent.click(button('React'))
  fireEvent.click(button('Borrar selección'))
  expect(matches()).toEqual([])
  expect(document.activeElement?.id).toBe('stack')
})
it('ofrece un regreso al inicio en una ruta desconocida', async () => {
  window.history.replaceState(null, '', '/#/projects/no-existe')
  render(<App />)
  expect(await screen.findByText('Página no encontrada')).toBeTruthy()
  expect(screen.getByRole('link', { name: 'Volver al inicio' })).toBeTruthy()
})
it('enlaza el código de Vizcash en la rama mango-salado en ambos idiomas', async () => {
  window.history.replaceState(null, '', '/#/projects/vizcash')
  render(<App />)
  const branch = 'https://github.com/DanielDdeY/Vizcash/tree/mango-salado'
  expect(
    (await screen.findByRole('link', { name: /GitHub · mango-salado/ })).getAttribute('href'),
  ).toBe(branch)
  fireEvent.click(screen.getByRole('button', { name: 'EN · Switch to English' }))
  expect(screen.getByRole('link', { name: /GitHub · mango-salado/ }).getAttribute('href')).toBe(
    branch,
  )
})
