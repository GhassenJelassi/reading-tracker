
import { useState } from 'react'

// Button component
function Button({ text, handleClick }) {
  return (
    <button onClick={handleClick}>
      {text}
    </button>
  )
}

// StatisticLine component
function StatisticLine({ text, value }) {
  return (
    <p>
      {text}: <strong>{value}</strong>
    </p>
  )
}

// Statistics component
function Statistics({ fiction, nonfiction, other, total }) {
  return (
    <div>
      <StatisticLine text="Fiction" value={fiction} />
      <StatisticLine text="Nonfiction" value={nonfiction} />
      <StatisticLine text="Other" value={other} />

      <h3>Total books read: {total}</h3>
    </div>
  )
}

// Main App component
function App() {

  // State variables
  const [fiction, setFiction] = useState(0)
  const [nonfiction, setNonfiction] = useState(0)
  const [other, setOther] = useState(0)

  // Calculate total books
  const total = fiction + nonfiction + other

  // Reading goal
  const goal = 20

  // Calculate progress
  const progress = Math.min((total / goal) * 100, 100)

  // Event handlers
  const incrementFiction = () => {
    setFiction(fiction + 1)
  }

  const incrementNonfiction = () => {
    setNonfiction(nonfiction + 1)
  }

  const incrementOther = () => {
    setOther(other + 1)
  }

  // Reset statistics
  const resetTracker = () => {
    setFiction(0)
    setNonfiction(0)
    setOther(0)
  }

  return (
    <div className="container">

      <h1>My Reading Tracker 📚</h1>

      <p>Track how many books you read this year!</p>

      <h2>Add a finished book</h2>

      <div className="buttons">

        <Button
          text="Fiction +1"
          handleClick={incrementFiction}
        />

        <Button
          text="Nonfiction +1"
          handleClick={incrementNonfiction}
        />

        <Button
          text="Other +1"
          handleClick={incrementOther}
        />

      </div>

      <h2>Reading Statistics</h2>

      {total === 0 ? (
        <p>No books tracked yet. Start reading!</p>
      ) : (
        <Statistics
          fiction={fiction}
          nonfiction={nonfiction}
          other={other}
          total={total}
        />
      )}

      <h2>Annual Reading Goal</h2>

      <p>{total} / {goal} books</p>

      <div className="progress">
        <div
          className="progress-fill"
          style={{ width: progress + '%' }}
        ></div>
      </div>

      <p>{Math.round(progress)}% completed</p>

      <button className="reset" onClick={resetTracker}>
        Reset Tracker
      </button>

    </div>
  )
}

export default App
