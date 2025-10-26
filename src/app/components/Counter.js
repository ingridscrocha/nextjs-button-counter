'use client'

import { useState } from 'react'

export default function Counter({ initialCount = 0, initialStep = 1 }) {
  const [count, setCount] = useState(initialCount)
  const [step, setStep] = useState(initialStep)

  const increment = () => setCount(prev => prev + step)
  const decrement = () => {
    if (count - step >= 0) {
      setCount(prev => prev - step)
    }
  }
  const reset = () => setCount(0)
  const handleStepChange = (e) => {
  const value = Math.max(1, Number(e.target.value))
  setStep(value)
}

  return (
    <section aria-live="polite" style={styles.section}>
      <h2>Count: {count}</h2>

      <div style={styles.buttons}>
        <button onClick={increment}>+{step}</button>
        <button onClick={decrement} disabled={count - step < 0}>-{step}</button>
        <button onClick={reset}>Reset</button>
      </div>

      <label style={{ marginTop: '1rem' }}>
        Step:
        <input
          type="number"
          value={step}
          onChange={handleStepChange}
          style={styles.input}
          aria-label="Step value"
        />
      </label>
    </section>
  )
}

const styles = {
  section: {
    border: '2px solid #ddd',
    borderRadius: '8px',
    padding: '1rem',
    maxWidth: '300px',
    marginBottom: '2rem'
  },
  buttons: {
    display: 'flex',
    gap: '0.5rem',
    marginTop: '1rem'
  },
  input: {
    marginLeft: '0.5rem',
    width: '60px'
  }
}