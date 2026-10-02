import { useIsTouchDevice } from './useIsTouchDevice'

function CalcScreen({ inputRef, value, preview, onChange }) {
  const isTouch = useIsTouchDevice()

  return (
    <div className="calc-screen">
      {preview !== null && <span className="calc-screen-preview">= {preview}</span>}
      <input
        ref={inputRef}
        type="text"
        inputMode={isTouch ? 'none' : 'decimal'}
        className="calc-screen-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="0"
        required
      />
    </div>
  )
}

export default CalcScreen
