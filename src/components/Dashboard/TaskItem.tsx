import React from 'react'
import { Task } from '../../utils/types'
import { useTasks } from '../../context/TaskContext'

export default function TaskItem({
  task,
  onEdit
}: {
  task: Task
  onEdit: (id: string) => void
}) {
  const { toggleTask, deleteTask } = useTasks()

  return (
    <li className={`task ${task.completed ? 'done' : ''}`}>
      <div className="task-main">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
        />

        <div>
          <strong>{task.title}</strong>
          <p className="muted">
            {new Date(task.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>

      <div className="task-actions">
        <button className="btn small ghost" onClick={() => onEdit(task.id)}>
          Edit
        </button>

        <button
          className="btn small"
          style={{ background: 'crimson' }}
          onClick={() => deleteTask(task.id)}
        >
          Delete
        </button>
      </div>
    </li>
  )
}
