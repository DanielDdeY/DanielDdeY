import { useState } from 'react'
import { ChevronLeft, ChevronRight, CreditCard, Cpu } from 'lucide-react'
import { Anchor } from '../../../features/projects/HotspotLayer'
import { Banner } from '../Banner'
import { banks, useDemo, money } from '../wallet'
export default function Credit() {
  const { card, setCard, tr } = useDemo()
  const [detail, show] = useState(false)
  const bank = banks[card],
    available = bank.limit - bank.used
  function select(i: number) {
    setCard((i + banks.length) % banks.length)
    show(false)
  }
  return (
    <>
      <Banner />
      <div className="vc-panel">
        <div className="vc-row">
          <h4>{tr('Carrusel de Tarjetas', 'Card carousel')}</h4>
          <em>
            {banks.length} {tr('Activas', 'Active')}
          </em>
        </div>
        <div className="vc-carousel">
          <button
            aria-label={tr('Tarjeta anterior', 'Previous card')}
            onClick={() => select(card - 1)}
          >
            <ChevronLeft />
          </button>
          <div className={'vc-bank vc-credit vc-' + bank.name}>
            <Anchor name="bank">
              <div className="vc-row">
                <b>{bank.name}</b>
                <CreditCard size={34} />
              </div>
              {tr('Crédito', 'Credit')}
            </Anchor>
            <Cpu size={34} />
            <code>**** **** **** {bank.end}</code>
            <Anchor name="creditLine">
              <div className="vc-row">
                {tr('Línea disponible', 'Credit line')}
                <b>{money(bank.limit)}</b>
              </div>
              <div className="vc-meter">
                <div style={{ width: (available / bank.limit) * 100 + '%' }} />
              </div>
              <div className="vc-row">
                <span>
                  {tr('Disponible', 'Available')} {money(available)}
                </span>
                <span>
                  {tr('Utilizada', 'Used')} {money(bank.used)}
                </span>
              </div>
            </Anchor>
            <div className="vc-row">
              <span>
                {tr('Saldo actual', 'Current balance')}
                <strong>{money(bank.balance)}</strong>
              </span>
              <button aria-expanded={detail} onClick={() => show(!detail)}>
                {tr('Detalles', 'Details')}
              </button>
            </div>
            {detail && (
              <div>
                {tr('Día de pago', 'Payment day')}: {bank.day} ·{' '}
                {tr('Línea utilizada', 'Credit used')} {Math.round((bank.used / bank.limit) * 100)}%
              </div>
            )}
          </div>
          <button
            aria-label={tr('Siguiente tarjeta', 'Next card')}
            onClick={() => select(card + 1)}
          >
            <ChevronRight />
          </button>
        </div>
        <div className="vc-dots">
          {banks.map((b, i) => (
            <button
              key={b.end}
              aria-label={tr('Ver tarjeta ', 'Show card ') + b.end}
              aria-pressed={i === card}
              onClick={() => select(i)}
            />
          ))}
        </div>
      </div>
    </>
  )
}
