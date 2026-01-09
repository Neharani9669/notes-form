import React, { useState, useEffect } from 'react';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';
import Loader from './components/Loader';
import EmptyState from './components/EmptyState';

function App() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Show loader for 1.5 seconds on initial load
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const handleAddNote = (note) => {
    setNotes([note, ...notes]); // Add new note to top
  };

  const handleDeleteNote = (index) => {
    setNotes(notes.filter((_, i) => i !== index));
  };

  return (
    <div className="app-container">
      <h1>My Notes</h1>

      <NoteForm addNote={handleAddNote} />

      {/* UI States */}
      {loading ? (
        <Loader />
      ) : notes.length === 0 ? (
        <EmptyState />
      ) : (
        <NoteList notes={notes} deleteNote={handleDeleteNote} />
      )}
    </div>
  );
}

export default App;