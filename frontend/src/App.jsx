import { useEffect, useState } from 'react'
import { fetchCurrencies, convertCurrency } from './api'
import CurrencySelect from './CurrencySelect'
import { currencyLabel } from './currencyData'
import './App.css'

function App() {
  const [currencies, setCurrencies] = useState([])
  const [from, setFrom] = useState('USD')
  const [to, setTo] = useState('ZMW')
  const [amount, setAmount] = useState('10')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [loadingCurrencies, setLoadingCurrencies] = useState(true)

  useEffect(() => {
    fetchCurrencies()
      .then((list) => setCurrencies(list))
      .catch((err) => setError(err.message))
      .finally(() => setLoadingCurrencies(false))
  }, [])

  async function handleConvert(e) {
    e.preventDefault()
    setError(null)
    setResult(null)
    setLoading(true)
    try {
      const data = await convertCurrency(from, to, amount)
      setResult(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  function handleSwap() {
    setFrom(to)
    setTo(from)
    setResult(null)
  }

  return (
    <div className="page">
      <main className="card">
        <h1>Currency Converter</h1>

        <form onSubmit={handleConvert}>
          <label className="field">
            <span>Amount</span>
            <input
              type="number"
              inputMode="decimal"
              step="any"
              min="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </label>

          <div className="currency-row">
            <CurrencySelect
              label="From"
              value={from}
              onChange={setFrom}
              currencies={currencies}
              disabled={loadingCurrencies}
            />

            <button type="button" className="swap-btn" onClick={handleSwap} aria-label="Swap currencies">
              ⇄
            </button>

            <CurrencySelect
              label="To"
              value={to}
              onChange={setTo}
              currencies={currencies}
              disabled={loadingCurrencies}
            />
          </div>

          <button type="submit" className="convert-btn" disabled={loading || loadingCurrencies}>
            {loading ? 'Converting…' : 'Convert'}
          </button>
        </form>

        {error && <p className="error">{error}</p>}

        {result && (
          <div className="result">
            <p>
              {result.amount.toFixed(2)} {result.from} = <strong>{result.result.toFixed(2)} {result.to}</strong>
            </p>
            <p className="result-names">
              {currencyLabel(result.from)} → {currencyLabel(result.to)}
            </p>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
