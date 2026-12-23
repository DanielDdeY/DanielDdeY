export type System = 'Windows' | 'Linux'
export type ProcessRow = { pid: number; name: string; mb: number; path: string; hung?: boolean }
const windows: ProcessRow[] = [
  { pid: 7777, name: 'frozen-app.exe', mb: 75, path: 'C:/Users/usuario/Desktop/', hung: true },
  { pid: 3456, name: 'java.exe', mb: 610, path: 'C:/Program Files/Java/bin/' },
  { pid: 4120, name: 'chrome.exe', mb: 512, path: 'C:/Program Files/Google/Chrome/Application/' },
  { pid: 9021, name: 'Code.exe', mb: 420, path: 'C:/Users/usuario/Apps/VS Code/' },
  { pid: 5544, name: 'steam.exe', mb: 340, path: 'C:/Program Files (x86)/Steam/' },
  { pid: 1023, name: 'Discord.exe', mb: 260, path: 'C:/Users/usuario/Apps/Discord/' },
]
const linux: ProcessRow[] = [
  { pid: 2076, name: 'firefox', mb: 625, path: '/usr/lib/firefox/' },
  { pid: 1415, name: 'gnome-shell', mb: 312, path: '/usr/bin/' },
  { pid: 3772, name: 'code', mb: 405, path: '/usr/share/code/' },
  { pid: 5232, name: 'java', mb: 250, path: '/usr/bin/' },
  { pid: 3179, name: 'terminal', mb: 86, path: '/usr/bin/' },
]
export function inventory(isLinux: boolean, closed: ProcessRow[]) {
  return isLinux ? linux : windows.filter((row) => !closed.includes(row))
}
export function sample(n: number, isLinux: boolean) {
  const x = n + (isLinux ? 14 : 0)
  const usage = Math.round(
    32 + 11 * Math.sin(x * 0.53) + 7 * Math.sin(x * 1.7) + 5 * Math.cos(x * 0.24),
  )
  const ram =
    Math.round(10 * (isLinux ? 5.4 : 12.3) + 5 * Math.sin(x * 0.28) + 2 * Math.cos(x * 0.74)) / 10
  const capacity = isLinux ? 16 : 32
  const gpuLoad = Math.round(48 + 19 * Math.sin(x * 0.34) + 10 * Math.cos(x * 1.2))
  return {
    usage,
    ram,
    capacity,
    percent: Math.round((1000 * ram) / capacity) / 10,
    temp: Math.round((44 + usage * 0.34 + 2 * Math.sin(x * 0.25)) * 10) / 10,
    power: Math.round((9 + usage * 0.71) * 10) / 10,
    gpuLoad,
    gpuTemp: Math.round(43 + 0.29 * gpuLoad + 2 * Math.sin(x * 0.6)),
    gpuPower: Math.round(26 + gpuLoad * 1.2),
  }
}
export type Reading = ReturnType<typeof sample>
export const gpuNames = ['NVIDIA GeForce RTX 3060', 'Intel® Iris® Xe Graphics']
export function clock(n: number) {
  return new Date((14 * 3600 + 32 * 60 + n) * 1000).toISOString().slice(11, 19)
}
