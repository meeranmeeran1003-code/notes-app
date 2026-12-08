import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

function NoteForm({ notes, addNote, updateNote }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const existing = notes.find((n) => String(n.id) === id)

  const [title, setTitle] = useState(existing ? existing.title : '')
  const [content, setContent] = useState(existing ? existing.content : '')

  const handleSubmit = () => {
    if (title.trim() === '' || content.trim() === '') {
      alert('Please fill title and content')
      return
    }
    if (existing) {
      updateNote(existing.id, { title, content })
    } else {
      addNote({ title, content })
    }
    navigate('/')
  }

  return (
    <div className="form">
      <h2>{existing ? 'Edit Note' : 'Add Note'}</h2>
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        rows="6"
        placeholder="Write your note..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <button className="btn save" onClick={handleSubmit}>
        {existing ? 'Update' : 'Save'}
      </button>
    </div>
  )
}

export default NoteForm