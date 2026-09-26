import { OPERATOR_KEYS } from './calculatorKeys'

function CalcOperatorRow({ onPress }) {
  return (
    <div className="calc-op-row">
      {OPERATOR_KEYS.map((key) => (
        <button
          key={key}
          type="button"
          className={`calc-chip${key === 'C' ? ' calc-chip-clear' : ''}`}
          onClick={() => onPress(key)}
        >
          {key}
        </button>
      ))}
    </div>
  )
}

export default CalcOperatorRow
