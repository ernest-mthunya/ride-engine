import React from 'react'
import { useAuth } from '../context/AuthContext'

export default function Home() {
  const { user } = useAuth()

  return (
    <div>
      <h2>Home</h2>
      {user ? (
        <p>Welcome, {user.email}!</p>
      ) : (
        <p>You are not logged in. Please register or login.</p>
      )}
    </div>
  )
}
