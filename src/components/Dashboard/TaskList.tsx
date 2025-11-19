import React from 'react'
import { Task } from '../../utils/types'
import TaskItem from './TaskItem'

export default function TaskList({
  tasks,
  onEdit
}: {
  tasks: Task[]
  onEdit: (id: string) => void
}) {
  if (tasks.length === 0)
    return <p className="empty">No tasks found...</p>

  return (
    <ul className="task-list">
      {tasks.map((t) => (
        <TaskItem key={t.id} task={t} onEdit={onEdit} />
      ))}
    </ul>
  )
}
