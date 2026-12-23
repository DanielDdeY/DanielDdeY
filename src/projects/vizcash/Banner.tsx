import { useViewer } from '../../features/projects/viewer'
import { useDemo } from './wallet'
export function Banner({ list, toggle }: { list?: boolean; toggle?: (v: boolean) => void }) {
  const { tr } = useDemo()
  const { screen, navigate } = useViewer()
  const credit = screen.id === 'credit',
    income = screen.id === 'income'
  const title = credit
    ? tr('Módulo de Tarjetas', 'Card module')
    : income
      ? tr('Módulo de Ingresos', 'Income module')
      : tr('Módulo de Proyecciones', 'Projection module')
  const copy = credit
    ? tr(
        'Administra tus tarjetas, líneas de crédito, ciclos de facturación y datos bancarios.',
        'Manage cards, credit lines, billing cycles and bank information.',
      )
    : income
      ? tr('Registra y consulta las entradas de dinero.', 'Record and review incoming money.')
      : tr(
          'Planifica metas, inversiones, préstamos y proyecciones financieras.',
          'Plan goals, investments, loans and financial projections.',
        )
  return (
    <div className="vc-banner">
      <div>
        <h4>{title}</h4>
        {copy}
      </div>
      <div>
        {credit ? (
          <span>{tr('Carrusel de Tarjetas', 'Card carousel')}</span>
        ) : income ? (
          <>
            <button aria-pressed={list} onClick={() => toggle?.(true)}>
              {tr('Listar Ingresos', 'List income')}
            </button>
            <button aria-pressed={!list} onClick={() => toggle?.(false)}>
              {tr('Agregar Ingreso', 'Add income')}
            </button>
          </>
        ) : (
          <>
            <button
              aria-pressed={screen.id === 'investments'}
              onClick={() => navigate('investments')}
            >
              {tr('Inversiones', 'Investments')}
            </button>
            <button aria-pressed={screen.id === 'forecast'} onClick={() => navigate('forecast')}>
              {tr('Proyecciones', 'Projections')}
            </button>
          </>
        )}
      </div>
    </div>
  )
}
