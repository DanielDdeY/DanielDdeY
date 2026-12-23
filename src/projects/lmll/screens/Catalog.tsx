import { Search, SlidersHorizontal } from 'lucide-react'
import { useState } from 'react'
import { Anchor } from '../../../features/projects/HotspotLayer'
import { allSizes, categories, genders, normalize, products, swatches } from '../catalog'
import { Title, Like, Photo } from '../parts'
import { money } from '../order'
import { useShop } from '../shop'

export default function Catalog() {
  const { es, lang, filters: f, filter, browse, translate, view, favorites, highlight } = useShop()
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const matches = products.filter(
    (p) =>
      (!f.gender || p.gender === f.gender) &&
      (!f.category || p.category === f.category) &&
      (!f.size || p.sizes.includes(f.size)) &&
      (!f.color || p.colors.includes(f.color)) &&
      (!f.favorites || favorites.includes(p.slug)) &&
      normalize([p.name.es, p.name.en, p.category, translate(p.category)].join(' ')).includes(
        normalize(f.q),
      ),
  )
  if (f.sort) matches.sort((a, b) => (f.sort === 'asc' ? a.price - b.price : b.price - a.price))
  return (
    <>
      <Title
        text={f.favorites ? (es ? 'Favoritos' : 'Favorites') : es ? 'Colección' : 'Collection'}
      />
      <p>
        {es
          ? 'Streetwear peruano, básicos premium y accesorios con identidad.'
          : 'Peruvian streetwear, premium basics and distinctive accessories.'}
      </p>
      <div className="lm-toolbar">
        <label className="lm-find">
          <Search size={18} />
          <input
            type="search"
            aria-label={es ? 'Buscar en la colección' : 'Search the collection'}
            placeholder={es ? 'Buscar en la colección' : 'Search the collection'}
            value={f.q}
            onChange={(e) => filter({ q: e.target.value })}
          />
        </label>
        <label>
          {es ? 'Ordenar por' : 'Sort by'}
          <select value={f.sort} onChange={(e) => filter({ sort: e.target.value })}>
            <option value="">{es ? 'Recomendados' : 'Recommended'}</option>
            <option value="asc">{es ? 'Menor precio' : 'Lowest price'}</option>
            <option value="desc">{es ? 'Mayor precio' : 'Highest price'}</option>
          </select>
        </label>
      </div>
      <div className="lm-catalog">
        <Anchor name="filters">
          <div className="lm-row lm-cap lm-filter-title">
            {es ? 'Filtros' : 'Filters'}
            <button className="lm-link" onClick={() => browse()}>
              {es ? 'Limpiar' : 'Clear'}
            </button>
          </div>
          <button
            className="lm-mobile-filter lm-btn outline-btn"
            aria-expanded={open || highlight === 'filters'}
            onClick={() => setOpen(!open)}
          >
            <SlidersHorizontal size={17} />
            {es ? 'Filtros' : 'Filters'} {open ? '−' : '+'}
          </button>
          <div className="lm-filters" data-open={open || highlight === 'filters'}>
            {(['gender', 'category'] as const).map((field) => (
              <fieldset key={field}>
                <legend className="lm-cap">
                  {field === 'gender' ? (es ? 'Género' : 'Gender') : es ? 'Categoría' : 'Category'}
                </legend>
                {['', ...(field === 'gender' ? genders : categories)].map((v) => (
                  <label key={v}>
                    <input
                      type="radio"
                      name={field}
                      checked={f[field] === v}
                      onChange={() => filter({ [field]: v })}
                    />
                    {v ? translate(v) : es ? (field === 'gender' ? 'Todos' : 'Todas') : 'All'}
                    {field === 'category' && (
                      <small>{products.filter((p) => !v || p.category === v).length}</small>
                    )}
                  </label>
                ))}
              </fieldset>
            ))}
            {(['size', 'color'] as const).map((field) => (
              <label key={field} className="lm-stack">
                {field === 'size' ? (es ? 'Talla' : 'Size') : 'Color'}
                <select value={f[field]} onChange={(e) => filter({ [field]: e.target.value })}>
                  <option value="">{es ? 'Cualquiera' : 'Any'}</option>
                  {(field === 'size' ? allSizes : Object.keys(swatches)).map((v) => (
                    <option key={v} value={v}>
                      {translate(v)}
                    </option>
                  ))}
                </select>
              </label>
            ))}
            <button
              className="lm-link"
              onClick={() => {
                browse()
                setOpen(false)
              }}
            >
              {es ? 'Restablecer filtros' : 'Reset filters'}
            </button>
          </div>
        </Anchor>
        <div>
          <div className="lm-row lm-count" role="status">
            {matches.length}{' '}
            {es
              ? matches.length === 1
                ? 'producto'
                : 'productos'
              : matches.length === 1
                ? 'product'
                : 'products'}
            {(f.favorites || f.size || f.color || f.category || f.gender || f.q) && (
              <button onClick={() => browse()} className="lm-link">
                {es ? 'Ver todo' : 'Show all'}
              </button>
            )}
          </div>
          <Anchor name="collection">
            <div className="lm-grid">
              {matches.slice(0, expanded ? products.length : 6).map((p) => (
                <div key={p.slug} className="lm-card">
                  <button className="lm-tile" onClick={() => view(p)} aria-label={p.name[lang]}>
                    <Photo product={p} />
                    <small className="lm-cap">
                      {translate(p.category)} · {translate(p.gender)}
                    </small>
                    <strong>{p.name[lang]}</strong>
                    <span className="lm-row">
                      <span>
                        <small>{es ? 'Desde' : 'From'}</small> {money(p.price)}
                      </span>
                      <span className="lm-dots">
                        {p.colors.map((c) => (
                          <i key={c} style={{ background: swatches[c] }} />
                        ))}
                      </span>
                    </span>
                  </button>
                  <Like product={p} />
                </div>
              ))}
            </div>
            {!matches.length && (
              <div className="lm-box">
                {f.favorites
                  ? es
                    ? 'Marca el corazón de una prenda para guardarla aquí.'
                    : 'Select a heart to save an item here.'
                  : es
                    ? 'Ninguna prenda coincide con estos filtros.'
                    : 'No products match these filters.'}
                <button className="lm-link" onClick={() => browse()}>
                  {es ? 'Ver colección' : 'Shop collection'}
                </button>
              </div>
            )}
          </Anchor>
          {matches.length > 6 && (
            <button className="lm-btn outline-btn lm-more" onClick={() => setExpanded(!expanded)}>
              {expanded
                ? es
                  ? 'Ver menos'
                  : 'Show less'
                : es
                  ? 'Ver los ' + matches.length + ' productos'
                  : 'View all ' + matches.length + ' products'}
            </button>
          )}
        </div>
      </div>
    </>
  )
}
