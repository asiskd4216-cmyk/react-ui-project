import React, { createContext, useContext, useEffect, useReducer } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { Task } from '../utils/types'
import { save, load } from '../utils/storage'

type State = { tasks: Task[] }

type Action =
  | { type: 'INIT'; payload: Task[] }
  | { type: 'ADD'; payload: Task }
  | { type: 'UPDATE'; payload: Task }
  | { type: 'DELETE'; payload: string }
  | { type: 'TOGGLE'; payload: string }

const initialState: State = { tasks: [] }

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'INIT':
      return { ...state, tasks: action.payload }

    case 'ADD':
      return { tasks: [action.payload, ...state.tasks] }

    case 'UPDATE':
      return {
        tasks: state.tasks.map(t =>
          t.id === action.payload.id ? action.payload : t
        )
      }

    case 'DELETE':
      return {
        tasks: state.tasks.filter(t => t.id !== action.payload)
      }

    case 'TOGGLE':
      return {
        tasks: state.tasks.map(t =>
          t.id === action.payload
            ? { ...t, completed: !t.completed }
            : t
        )
      }

    default:
      return state
  }
}

const TaskContext = createContext<{
  tasks: Task[]
  addTask: (title: string, description?: string) => void
  updateTask: (task: Task) => void
  deleteTask: (id: string) => void
  toggleTask: (id: string) => void
} | null>(null)

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    const saved = load<Task[]>('tasks')
    if (saved) {
      dispatch({ type: 'INIT', payload: saved })
    } else {
      const example: Task[] = [
        {
          id: uuidv4(),
          title: 'Welcome task',
          description: 'This is a sample task. Edit or delete it.',
          completed: false,
          createdAt: new Date().toISOString()
        }
      ]

      dispatch({ type: 'INIT', payload: example })
    }
  }, [])

  useEffect(() => {
    save('tasks', state.tasks)
  }, [state.tasks])

  const addTask = (title: string, description?: string) => {
    const newTask: Task = {
      id: uuidv4(),
      title,
      description,
      completed: false,
      createdAt: new Date().toISOString()
    }

    dispatch({ type: 'ADD', payload: newTask })
  }

  const updateTask = (task: Task) => {
    dispatch({
      type: 'UPDATE',
      payload: { ...task, updatedAt: new Date().toISOString() }
    })
  }

  const deleteTask = (id: string) => {
    dispatch({ type: 'DELETE', payload: id })
  }

  const toggleTask = (id: string) => {
    dispatch({ type: 'TOGGLE', payload: id })
  }

  return (
    <TaskContext.Provider
      value={{ tasks: state.tasks, addTask, updateTask, deleteTask, toggleTask }}
    >
      {children}
    </TaskContext.Provider>
  )
}

export const useTasks = () => {
  const ctx = useContext(TaskContext)
  if (!ctx) throw new Error('useTasks must be used inside TaskProvider')
  return ctx
}
