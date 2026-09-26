function CalcScreen({ inputRef, value, preview, onChange }) {
  return (
    <div className="calc-screen">
      {preview !== null && <span className="calc-screen-preview">= {preview}</span>}
      <input
        ref={inputRef}
        type="text"
        inputMode="decimal"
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
