import { useState, useEffect } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import NoteCard from './components/NoteCard'
import NoteForm from './components/NoteForm'
import './App.css'

function App() {
  const [notes, setNotes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('notes')) || []
    } catch {
      return []
    }
  })
  const [search, setSearch] = useState('')

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes))
  }, [notes])

  const addNote = (note) => setNotes([{ id: Date.now(), ...note }, ...notes])

  const updateNote = (id, data) =>
    setNotes(notes.map((n) => (n.id === id ? { ...n, ...data } : n)))

  const deleteNote = (id) => {
    if (window.confirm('Delete this note?')) {
      setNotes(notes.filter((n) => n.id !== id))
    }
  }

  const filtered = notes.filter(
    (n) =>
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.content.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="app">
      <nav className="nav">
        <h1>📝 Notes App</h1>
        <div>
          <Link to="/" className="link">Home</Link>
          <Link to="/add" className="link">Add Note</Link>
        </div>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <div>
              <input
                className="search"
                placeholder="Search notes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <div className="grid">
                {filtered.length === 0 && <p>No notes found.</p>}
                {filtered.map((n) => (
                  <NoteCard key={n.id} note={n} onDelete={deleteNote} />
                ))}
              </div>
            </div>
          }
        />
        <Route
          path="/add"
          element={<NoteForm notes={notes} addNote={addNote} updateNote={updateNote} />}
        />
        <Route
          path="/edit/:id"
          element={<NoteForm notes={notes} addNote={addNote} updateNote={updateNote} />}
        />
      </Routes>
    </div>
  )
}

export default App