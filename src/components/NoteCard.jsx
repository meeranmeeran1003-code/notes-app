import { Link } from 'react-router-dom'

function NoteCard({ note, onDelete }) {
  return (
    <div className="card">
      <h3>{note.title}</h3>
      <p>{note.content}</p>
      <div className="actions">
        <Link to={`/edit/${note.id}`} className="btn edit">Edit</Link>
        <button className="btn delete" onClick={() => onDelete(note.id)}>Delete</button>
      </div>
    </div>
  )
}

export default NoteCard