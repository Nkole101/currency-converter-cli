import { useEffect, useMemo, useRef, useState } from 'react'
import { currencyLabel, currencyMatchesQuery } from './currencyData'

function CurrencySelect({ label, value, onChange, currencies, disabled }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const rootRef = useRef(null)
  const searchRef = useRef(null)

  useEffect(() => {
    function handleOutsideClick(e) {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false)
        setQuery('')
      }
    }
    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [])

  useEffect(() => {
    if (open) searchRef.current?.focus()
  }, [open])

  const filtered = useMemo(
    () => currencies.filter((code) => currencyMatchesQuery(code, query)),
    [currencies, query],
  )

  function selectCode(code) {
    onChange(code)
    setOpen(false)
    setQuery('')
  }

  return (
    <div className="currency-select" ref={rootRef}>
      <span className="field-label">{label}</span>
      <button
        type="button"
        className="currency-select-trigger"
        disabled={disabled}
        onClick={() => setOpen((o) => !o)}
      >
        {value ? currencyLabel(value) : 'Select currency'}
      </button>

      {open && (
        <div className="currency-select-panel">
          <input
            ref={searchRef}
            type="text"
            className="currency-select-search"
            placeholder="Search code, name, or country…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setOpen(false)
              if (e.key === 'Enter' && filtered.length > 0) selectCode(filtered[0])
            }}
          />
          <ul className="currency-select-list">
            {filtered.length === 0 && <li className="currency-select-empty">No matches</li>}
            {filtered.map((code) => (
              <li key={code}>
                <button
                  type="button"
                  className={code === value ? 'active' : ''}
                  onClick={() => selectCode(code)}
                >
                  {currencyLabel(code)}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default CurrencySelect
