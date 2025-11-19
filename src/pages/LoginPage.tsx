import React from 'react'
import LoginForm from '../components/Auth/LoginForm'

export default function LoginPage() {
  return (
    <main className="page-wrap center">
      <section className="card">
        <h1>Sign in</h1>
        <p className="muted">Use any email. This is a demo UI only.</p>

        <LoginForm />
      </section>
    </main>
  )
}
