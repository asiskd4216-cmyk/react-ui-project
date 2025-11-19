import React, { useMemo, useState } from 'react'
import { TaskProvider, useTasks } from '../context/TaskContext'
import Header from '../components/Shared/Header'
import InfoCard from '../components/Dashboard/InfoCard'
import TaskList from '../components/Dashboard/TaskList'
import TaskEditorModal from '../components/Dashboard/TaskEditorModal'
import SearchInput from '../components/Shared/SearchInput'

function DashboardContent() {
  const { tasks } = useTasks()
  const [query, setQuery] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)

  const filtered = useMemo(
    () => tasks.filter(t => t.title.toLowerCase().includes(query.toLowerCase())),
    [tasks, query]
  )

  const completed = tasks.filter(t => t.completed).length

  return (
    <main className="page-wrap">
      <Header />

      {/* dashboard cards */}
      <section className="grid cards">
        <InfoCard title="Total tasks" value={tasks.length} />
        <InfoCard title="Completed" value={completed} />
        <InfoCard title="Pending" value={tasks.length - completed} />
      </section>

      {/* search + add new */}
      <section className="controls">
        <SearchInput value={query} onChange={setQuery} />
        <button className="btn" onClick={() => setEditingId('new')}>
          + New Task
        </button>
      </section>

      {/* list */}
      <TaskList tasks={filtered} onEdit={(id) => setEditingId(id)} />

      {/* modal */}
      {editingId && (
        <TaskEditorModal
          id={editingId}
          onClose={() => setEditingId(null)}
        />
      )}
    </main>
  )
}

export default function DashboardPage() {
  return (
    <TaskProvider>
      <DashboardContent />
    </TaskProvider>
  )
}
