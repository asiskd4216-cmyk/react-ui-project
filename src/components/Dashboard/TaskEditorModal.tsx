import React, { useEffect, useState } from 'react'
import { useTasks } from '../../context/TaskContext'
import { Task } from '../../utils/types'

export default function TaskEditorModal({
  id,
  onClose
}: {
  id: string
  onClose: () => void
}) {
  const { tasks, addTask, updateTask } = useTasks()

  const existing = id !== 'new' ? tasks.find((t) => t.id === id) : null

  const [title, setTitle] = useState(existing?.title || '')
  const [description, setDescription] = useState(existing?.description || '')

  const handleSave = () => {
    if (!title.trim()) return alert('Title is required')

    if (existing) {
      const updated: Task = {
        ...existing,
        title,
        description,
        updatedAt: new Date().toISOString()
      }
      updateTask(updated)
    } else {
      addTask(title, description)
    }

    onClose()
  }

  useEffect(() => {
    const listener = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', listener)
    return () => window.removeEventListener('keydown', listener)
  }, [])

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>{existing ? 'Edit Task' : 'New Task'}</h3>

        <label>
          Title
          <input
            type="text"
            placeholder="Task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>

        <label>
          Description
          <textarea
            placeholder="Optional description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>

        <div className="modal-actions">
          <button className="btn ghost" onClick={onClose}>
            Cancel
          </button>
          <button className="btn" onClick={handleSave}>
            Save
          </button>
        </div>
      </div>
    </div>
  )
}
