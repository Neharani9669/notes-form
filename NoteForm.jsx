import React, { useState } from 'react';

function NoteForm({ addNote }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const submitNote = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Title is required');
      return;
    }
    addNote({ title, description });
    setTitle('');
    setDescription('');
    setError('');
  };

  return (
    <form className="note-form" onSubmit={submitNote}>
      <input
        type="text"
        placeholder="Enter title"
        value={title}
        onChange={(e) => {
          setTitle(e.target.value);
          if (e.target.value.trim()) setError('');
        }}
      />
      {error && <small className="error">{error}</small>}
      <textarea
        placeholder="Enter description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button type="submit" disabled={!title.trim()}>
        Add
      </button>
    </form>
  );
}

export default NoteForm;