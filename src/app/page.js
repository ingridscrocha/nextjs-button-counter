'use client' 
import Counter from './components/Counter'

export default function HomePage() {
  return (
    <main style={{ padding: '2rem' }}>
      <h1>🧮 Button Counter App</h1>
      <Counter />
      <hr />
      <Counter initialCount={5} initialStep={2} />
    </main>
  )
}
