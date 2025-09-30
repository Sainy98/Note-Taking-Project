import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import AuthLayout from "./components/AuthLayout";
import SignUpForm from "./components/SignUpForm";
import SignInForm from "./components/SignInForm";
import Dashboard from "./components/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const [user, setUser] = useState(null);
  const [notes, setNotes] = useState([]);
  const [token, setToken] = useState(localStorage.getItem("token"));

  // Load notes when user logs in
  useEffect(() => {
    if (token) {
      fetch("https://nt-backend-bm5z.onrender.com/api/notes", {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => res.json())
        .then((data) => setNotes(data))
        .catch((err) => console.error("Error fetching notes:", err));
    }
  }, [token]);

  // Create new note
  const handleCreateNote = async () => {
    const text = prompt("Enter note:");
    if (!text) return;

    const res = await fetch("https://nt-backend-bm5z.onrender.com/api/notes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ text }),
    });

    if (res.ok) {
      const newNote = await res.json();
      setNotes([newNote, ...notes]);
    }
  };

  // Delete note
  const handleDeleteNote = async (id) => {
    const res = await fetch(`https://nt-backend-bm5z.onrender.com/api/notes/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    if (res.ok) {
      setNotes(notes.filter((note) => note._id !== id));
    }
  };

  // Sign out
  const handleSignOut = () => {
    setToken(null);
    localStorage.removeItem("token");
    setUser(null);
    setNotes([]);
  };

  return (
    <Router>
      <AuthLayout>
        <Routes>
          <Route path="/signin" element={<SignInForm />} />
          <Route path="/signup" element={<SignUpForm />} />
          <Route path="/" element={<SignInForm />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard
                  user={user}
                  notes={notes}
                  onSignOut={handleSignOut}
                  onCreateNote={handleCreateNote}
                  onDeleteNote={handleDeleteNote}
                />
              </ProtectedRoute>
            }
          />
        </Routes>
      </AuthLayout>
    </Router>
  );
}

export default App;
