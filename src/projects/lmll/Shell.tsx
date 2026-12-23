import { Heart, ShoppingBag, Truck, UserRound, BookOpen, Search, Moon, Sun } from 'lucide-react'
import { useState, type PropsWithChildren } from 'react'
import { Anchor } from '../../features/projects/HotspotLayer'
import { assetRoot, genders } from './catalog'
import { ShopContext, useStoreState } from './shop'
import './shop.css'
export default function Shell({ children }: PropsWithChildren) {
  const shop = useStoreState()
  const { es, screen, translate, navigate, browse, filters, bag } = shop
  const [mode, setMode] = useState<{ outer: string; dark: boolean }>()
  const dark = mode?.outer === shop.theme ? mode.dark : shop.theme === 'dark'
  const count = bag.reduce((sum, item) => sum + item.quantity, 0)
  return (
    <ShopContext.Provider value={shop}>
      <div className="lm-store" data-dark={dark}>
        <div className="lm-strip">
          <span>
            {es ? 'Envío gratis en compras desde S/ 299' : 'Free shipping on orders from S/ 299'}
          </span>
          <button onClick={() => navigate('tracking')}>
            <Truck size={15} />
            {es ? 'Rastrear pedido' : 'Track order'}
          </button>
        </div>
        <div className="lm-nav">
          <button className="lm-logo" onClick={() => browse()}>
            <img
              src={assetRoot + (dark ? 'logo-fondo-oscuro.png' : 'logo-fondo-claro.png')}
              alt="La Moda te Llama"
            />
          </button>
          <div className="lm-links">
            {['', ...genders].map((g) => (
              <button
                key={g}
                aria-pressed={screen.id === 'catalog' && filters.gender === g && !filters.favorites}
                onClick={() => browse({ gender: g })}
              >
                {g ? translate(g) : es ? 'Colección' : 'Collection'}
              </button>
            ))}
          </div>
          <form
            className="lm-find"
            onSubmit={(e) => {
              e.preventDefault()
              browse({
                q: String(new FormData(e.currentTarget).get('search')),
              })
              e.currentTarget.reset()
            }}
          >
            <button aria-label={es ? 'Buscar' : 'Search'}>
              <Search size={17} />
            </button>
            <input
              name="search"
              aria-label={es ? 'Buscar productos' : 'Find products'}
              placeholder={es ? 'Buscar productos' : 'Find products'}
            />
          </form>
          <div className="lm-icons">
            <button
              aria-label={es ? 'Cambiar tema de la tienda' : 'Toggle store theme'}
              onClick={() => setMode({ outer: shop.theme, dark: !dark })}
            >
              {dark ? <Sun /> : <Moon />}
            </button>
            <button
              aria-label={es ? 'Favoritos' : 'Favorites'}
              aria-pressed={screen.id === 'catalog' && filters.favorites}
              onClick={() =>
                browse({
                  favorites: !filters.favorites || screen.id !== 'catalog',
                })
              }
            >
              <Heart />
            </button>
            <Anchor name="account">
              <button
                aria-label={es ? 'Mi cuenta' : 'My account'}
                onClick={() => navigate('account')}
              >
                <UserRound />
              </button>
            </Anchor>
            <button
              aria-label={(es ? 'Mi bolsa, ' : 'My bag, ') + count}
              onClick={() => navigate('bag')}
            >
              <ShoppingBag />
              {count > 0 && <b>{count}</b>}
            </button>
          </div>
        </div>
        <div className="lm-main">{children}</div>
        <div className="lm-foot">
          <button onClick={() => browse()}>{es ? 'Toda la colección' : 'Shop all'}</button>
          <button onClick={() => navigate('tracking')}>
            {es ? 'Rastrear pedido' : 'Track order'}
          </button>
          <button onClick={() => navigate('claims')}>
            <BookOpen size={16} />
            {es ? 'Libro de reclamaciones' : 'Complaints book'}
          </button>
          <button onClick={() => navigate('account')}>{es ? 'Mi cuenta' : 'My account'}</button>
        </div>
      </div>
    </ShopContext.Provider>
  )
}
