import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Dashboard.css";

function Dashboard({ onSignOut }) {
  const [user, setUser] = useState(null);
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    // Fetch logged-in user
    axios
      .get("https://nt-backend-bm5z.onrender.com/api/auth/me", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setUser(res.data.user))
      .catch((err) => console.error(err));

    // Fetch user's notes
    axios
      .get("https://nt-backend-bm5z.onrender.com/api/notes", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setNotes(res.data.notes))
      .catch((err) => console.error(err));
  }, []);

  // Function to delete note
  const handleDeleteNote = (id) => {
    const token = localStorage.getItem("token");
    axios
      .delete(`https://nt-backend-bm5z.onrender.com//api/notes/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(() => setNotes(notes.filter((note) => note._id !== id)))
      .catch((err) => console.error(err));
  };

  // Function to create note
  const handleCreateNote = () => {
    const token = localStorage.getItem("token");
    const text = prompt("Enter note text:");
    if (!text) return;

    axios
      .post(
        "https://nt-backend-bm5z.onrender.com/api/notes",
        { text },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then((res) => setNotes([...notes, res.data.note]))
      .catch((err) => console.error(err));
  };

  return (
    <div className="dashboard-page">

    <div className="dashboard-container">
      <header className="dashboard-header">
        <img src="/top.png" alt="logo" className="dashboard-logo" />
        <span className="dashboard-title">Dashboard</span>
        <button className="dashboard-logout" onClick={onSignOut}>Sign Out</button>
      </header>

      <div className="dashboard-welcome">
        <strong>Welcome, {user?.name || "User"} !</strong>
        <div className="dashboard-email">
          Email: {user?.email || "xxxxxx@xxxx.com"}
        </div>
      </div>

      <button className="dashboard-create-btn" onClick={handleCreateNote}>
        Create Note
      </button>

      <div className="dashboard-section-title">Notes</div>
      <div>
        {(Array.isArray(notes) ? notes : []).map((note) => (
          <div className="dashboard-note-card" key={note._id}>
            <span>{note.text}</span>
            <button
              className="dashboard-note-delete"
              onClick={() => handleDeleteNote(note._id)}
            >
              <span role="img" aria-label="delete">
                🗑️
              </span>
            </button>
          </div>
        ))}
      </div>
    </div>
    </div>
  );
}

export default Dashboard;
