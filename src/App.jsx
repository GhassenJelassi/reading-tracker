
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
    <p className="stat-line">
      <span>{text}</span>
      <strong>{String(value).padStart(2, '0')}</strong>
    </p>
  )
}

// Statistics component
function Statistics({ fiction, nonfiction, other, total }) {
  return (
    <div className="statistics">
      <StatisticLine text="Fiction" value={fiction} />
      <StatisticLine text="Nonfiction" value={nonfiction} />
      <StatisticLine text="Other" value={other} />

      <div className="total">
        <span>Total books read</span>
        <strong>{total}</strong>
      </div>
    </div>
  )
}

// Main App component
function App() {
  const [fiction, setFiction] = useState(0)
  const [nonfiction, setNonfiction] = useState(0)
  const [other, setOther] = useState(0)

  const total = fiction + nonfiction + other
  const goal = 20
  const progress = Math.min((total / goal) * 100, 100)

  const incrementFiction = () => {
    setFiction(fiction + 1)
  }

  const incrementNonfiction = () => {
    setNonfiction(nonfiction + 1)
  }

  const incrementOther = () => {
    setOther(other + 1)
  }

  const resetTracker = () => {
    setFiction(0)
    setNonfiction(0)
    setOther(0)
  }

  return (
    <div className="page">
      <main className="container">
        <header className="header">
          <p className="eyebrow">THE READING ROOM · EST. 2026</p>
          <h1>My Reading Journal 📖</h1>
          <p className="subtitle">
            A record of books read and stories discovered.
          </p>
        </header>

        <div className="section-divider">
          ANNUAL READING RECORD
        </div>

        <section className="reading-section">
          <h2>Add a finished book</h2>
          <p className="description">
            Finished a book? Add it to your reading record.
          </p>

          <div className="buttons">
            <div className="category fiction-category">
              <span>Fiction</span>
              <Button text="+ Add book" handleClick={incrementFiction} />
            </div>

            <div className="category nonfiction-category">
              <span>Nonfiction</span>
              <Button text="+ Add book" handleClick={incrementNonfiction} />
            </div>

            <div className="category other-category">
              <span>Other</span>
              <Button text="+ Add book" handleClick={incrementOther} />
            </div>
          </div>
        </section>

        <section className="statistics-section">
          <h2>Reading Statistics</h2>

          {total === 0 ? (
            <p className="empty-message">
              No books tracked yet. Start your reading journey!
            </p>
          ) : (
            <Statistics
              fiction={fiction}
              nonfiction={nonfiction}
              other={other}
              total={total}
            />
          )}
        </section>

        <section className="goal-section">
          <div className="goal-heading">
            <h2>Annual Reading Goal</h2>
            <span>{total} / {goal} books</span>
          </div>

          <div className="progress">
            <div
              className="progress-fill"
              style={{ width: progress + '%' }}
            ></div>
          </div>

          <p className="goal-text">
            {Math.round(progress)}% of your goal completed
          </p>
        </section>

        <footer>
          <button className="reset" onClick={resetTracker}>
            Reset reading record
          </button>

          <p className="footer-text">
            A YEAR OF READING, ONE PAGE AT A TIME
          </p>
        </footer>
      </main>
    </div>
  )
}

export default App
