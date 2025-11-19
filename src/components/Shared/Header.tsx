import React from 'react'
import { useAuth } from '../../context/AuthContext'

export default function Header() {
  const { logout } = useAuth()

  return (
    <header className="header">
      <h2>Dashboard</h2>

      <button className="btn ghost" onClick={logout}>
        Logout
      </button>
    </header>
  )
}
