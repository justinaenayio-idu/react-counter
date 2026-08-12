import { useState } from 'react'
import './App.css'

function App () {
  return (
    <div>
      <Counter />
    </div>
  )
}


function Counter () {
  const [step, setStep] = useState(0);
  const [count, setCount] = useState(0);

  const today = new Date();

  const date = new Date(today);
  date.setDate(today.getDate() + count);


  return (
    <>
      <div className = "steps">
        <button onClick = {() => setStep(step - 1)}>
          -
        </button>
        <p>Steps: {step}</p>

        <button onClick = {() => setStep(step + 1)}>
          +
        </button>
      </div>

      <section className = "steps">
        <button onClick = {() => setCount(count - 1)}
        >
          - 
        </button>

        <p>Count: {count} </p>

        <button onClick = {() => setCount(count + 1)} >
          + 
        </button>
      </section>
      <p>{count} days from today is {date.toDateString()} </p>
    </>
  )
}

export default App;