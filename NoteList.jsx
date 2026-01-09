import React from 'react';
import NoteItem from './NoteItem';

function NoteList({ notes, deleteNote }) {
  return (
    <div className="note-list">
      {notes.map((note, index) => (
        <NoteItem
          key={index}
          note={note}
          onDelete={() => deleteNote(index)}
        />
      ))}
    </div>
  );
}

export default NoteList;