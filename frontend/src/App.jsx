import { useEffect, useState } from 'react'
import { fetchCurrencies, convertCurrency } from './api'
import CurrencySelect from './CurrencySelect'
import CalculatorInput from './CalculatorInput'
import ThemePicker from './ThemePicker'
import LoadingScreen from './LoadingScreen'
import { useTheme } from './useTheme'
import { currencyLabel } from './currencyData'
import { evaluateExpression } from './mathEval'
import './App.css'

function useConverter(initialFrom, initialTo) {
  const [from, setFrom] = useState(initialFrom)
  const [to, setTo] = useState(initialTo)
  const [amount, setAmount] = useState('10')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [rate, setRate] = useState(null)
  const [rateError, setRateError] = useState(null)

  useEffect(() => {
    if (!from || !to) return
    let cancelled = false

    if (from === to) {
      setRate(1)
      setRateError(null)
      return
    }

    convertCurrency(from, to, 1)
      .then((data) => {
        if (!cancelled) {
          setRate(data.result)
          setRateError(null)
        }
      })
      .catch((err) => {
        if (!cancelled) setRateError(err.message)
      })

    return () => {
      cancelled = true
    }
  }, [from, to])

  async function handleConvert(e) {
    e.preventDefault()
    setError(null)
    setResult(null)

    let value
    try {
      value = evaluateExpression(amount)
    } catch {
      setError('Enter a valid amount or expression')
      return
    }

    setLoading(true)
    try {
      const data = await convertCurrency(from, to, value)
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

  return { from, setFrom, to, setTo, amount, setAmount, result, loading, error, rate, rateError, handleConvert, handleSwap }
}

function ConverterForm({ converter, currencies, loadingCurrencies }) {
  const { from, setFrom, to, setTo, amount, setAmount, result, loading, error, rate, rateError, handleConvert, handleSwap } = converter

  return (
    <form onSubmit={handleConvert}>
      <CalculatorInput label="Amount" value={amount} onChange={setAmount} />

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

      <p className="live-rate">
        {rateError ? rateError : rate == null ? 'Loading rate…' : `1 ${from} = ${rate.toFixed(4)} ${to}`}
      </p>

      <button type="submit" className="convert-btn" disabled={loading || loadingCurrencies}>
        {loading ? 'Converting…' : 'Convert'}
      </button>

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
    </form>
  )
}

function App() {
  const { theme, setTheme, custom, updateCustom } = useTheme()
  const [currencies, setCurrencies] = useState([])
  const [loadingCurrencies, setLoadingCurrencies] = useState(true)
  const [loadError, setLoadError] = useState(null)
  const [showSecondRow, setShowSecondRow] = useState(false)

  const primary = useConverter('USD', 'ZMW')
  const secondary = useConverter('USD', 'EUR')

  useEffect(() => {
    fetchCurrencies()
      .then((list) => setCurrencies(list))
      .catch((err) => setLoadError(err.message))
      .finally(() => setLoadingCurrencies(false))
  }, [])

  if (loadingCurrencies) {
    return <LoadingScreen />
  }

  return (
    <div className="page">
      <main className="card">
        <div className="card-header">
          <h1>Accuracy</h1>
          <ThemePicker theme={theme} setTheme={setTheme} custom={custom} updateCustom={updateCustom} />
        </div>

        {loadError && <p className="error">{loadError}</p>}

        <ConverterForm converter={primary} currencies={currencies} loadingCurrencies={loadingCurrencies} />

        {showSecondRow ? (
          <>
            <hr className="converter-divider" />
            <div className="second-row-header">
              <span>Second conversion</span>
              <button type="button" className="remove-row-btn" onClick={() => setShowSecondRow(false)}>
                Remove
              </button>
            </div>
            <ConverterForm converter={secondary} currencies={currencies} loadingCurrencies={loadingCurrencies} />
          </>
        ) : (
          <button type="button" className="add-row-btn" onClick={() => setShowSecondRow(true)}>
            + Add another conversion
          </button>
        )}
      </main>
    </div>
  )
}

export default App
