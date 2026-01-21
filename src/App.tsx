import { Link, Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Register from './pages/Register'
import Login from './pages/Login'
import { useAuth } from './context/AuthContext'

function App() {
  const { user, logout } = useAuth()

  return (
    <div className="App">
      <nav>
        <Link to="/">Home</Link> | <Link to="/register">Register</Link> |{' '}
        <Link to="/login">Login</Link>
        {user && (
          <>
            {' '}
            | <span>Signed in: {user.email}</span>{' '}
            <button onClick={() => logout()}>Logout</button>
          </>
        )}
      </nav>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
