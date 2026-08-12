import { useState } from 'react'

function App () {
  return (
    <div>
      <Counter />
    </div>
  )
}

function Counter () {
  const [count, setCount] = useState(0)
  const [step, setStep] = useState(1)

  const today = new Date();
  const date = new Date(today)
  date.setDate(today.getDate() + count)

  return (
    <>
      <div>
        <button onClick = {() => setStep((s) => s - 1)}> - </button>

        <span>Steps: {step} </span>
        
        <button onClick = {() => setStep((s) => s + 1)}> + </button>
      </div>

      <div>
        <button onClick = {() => setCount((c) => c - step)}> - </button>

        <span>Count: {count}</span>

        <button onClick = {() => setCount((c) => c + step)}> + </button>
      </div>


      <p>
        <span>{count === 0
        ? "Today is"
        : count >= 0 
        ? `${count} day(s) from today is`
        : `${Math.abs(count)} day(s) ago was `}</span>
        <span> {date.toDateString()} </span>
        </p>
    </>
  )
}

export default App;