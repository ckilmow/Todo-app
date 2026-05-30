import { useEffect, useState } from 'react'

const STORAGE_KEY = 'todos'
const PRIORITIES = ['low', 'medium', 'high']
const CATEGORIES = ['Work', 'Personal', 'Shopping', 'Health', 'Other']

export default function Home() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState('')
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [mounted, setMounted] = useState(false)
  const [priority, setPriority] = useState('medium')
  const [category, setCategory] = useState('Other')
  const [dueDate, setDueDate] = useState('')
  const [sortBy, setSortBy] = useState('date')
  const [showAdvanced, setShowAdvanced] = useState(false)

  // Load todos from localStorage on mount
  useEffect(() => {
    setMounted(true)
    const savedTodos = localStorage.getItem(STORAGE_KEY)
    if (savedTodos) {
      try {
        setTodos(JSON.parse(savedTodos))
      } catch (error) {
        console.error('Failed to load todos:', error)
      }
    }
  }, [])

  // Save todos to localStorage whenever they change
  useEffect(() => {
    if (mounted) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
    }
  }, [todos, mounted])

  const addTodo = (e) => {
    e.preventDefault()
    if (input.trim() === '') return

    const newTodo = {
      id: Date.now(),
      text: input,
      completed: false,
      priority,
      category,
      dueDate,
      createdAt: new Date().toISOString(),
      tags: []
    }

    setTodos([...todos, newTodo])
    setInput('')
    setPriority('medium')
    setCategory('Other')
    setDueDate('')
  }

  const toggleComplete = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed))
  }

  const exportData = () => {
    const dataStr = JSON.stringify(todos, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `todos-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const importData = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      try {
        const importedTodos = JSON.parse(event.target.result)
        if (Array.isArray(importedTodos)) {
          setTodos([...todos, ...importedTodos])
          alert('Tasks imported successfully!')
        }
      } catch (error) {
        alert('Failed to import tasks. Please check the file format.')
      }
    }
    reader.readAsText(file)
  }

  const filteredTodos = todos
    .filter(todo => {
      if (filter === 'active') return !todo.completed
      if (filter === 'completed') return todo.completed
      return true
    })
    .filter(todo => 
      todo.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
      todo.category.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'priority') {
        const priorityOrder = { high: 0, medium: 1, low: 2 }
        return priorityOrder[a.priority] - priorityOrder[b.priority]
      }
      if (sortBy === 'due-date') {
        if (!a.dueDate) return 1
        if (!b.dueDate) return -1
        return new Date(a.dueDate) - new Date(b.dueDate)
      }
      return new Date(b.createdAt) - new Date(a.createdAt)
    })

  const activeCount = todos.filter(todo => !todo.completed).length
  const completedCount = todos.filter(todo => todo.completed).length
  const completionPercentage = todos.length > 0 ? Math.round((completedCount / todos.length) * 100) : 0

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return '#ef4444'
      case 'medium': return '#f59e0b'
      case 'low': return '#10b981'
      default: return '#6b7280'
    }
  }

  const isOverdue = (dueDate) => {
    if (!dueDate) return false
    return new Date(dueDate) < new Date()
  }

  if (!mounted) {
    return <div></div>
  }

  return (
    <div className="container">
      <div className="app">
        {/* Header */}
        <div className="header">
          <h1>✓ Todo App</h1>
          <p className="subtitle">Stay organized with local storage</p>
        </div>

        {/* Search Bar */}
        <div className="search-section">
          <input
            type="text"
            placeholder="🔍 Search tasks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-field"
          />
        </div>

        {/* Input Form */}
        <form className="input-form" onSubmit={addTodo}>
          <input
            type="text"
            placeholder="Add a new task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="input-field"
          />
          <button type="button" onClick={() => setShowAdvanced(!showAdvanced)} className="toggle-advanced">
            ⚙️
          </button>
          <button type="submit" className="add-btn">Add</button>
        </form>

        {/* Advanced Options */}
        {showAdvanced && (
          <div className="advanced-options">
            <div className="option-group">
              <label>Priority:</label>
              <select value={priority} onChange={(e) => setPriority(e.target.value)} className="select-field">
                {PRIORITIES.map(p => <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>)}
              </select>
            </div>
            <div className="option-group">
              <label>Category:</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="select-field">
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="option-group">
              <label>Due Date:</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="date-field"
              />
            </div>
          </div>
        )}

        {/* Sort Options */}
        <div className="sort-section">
          <label>Sort by:</label>
          <div className="sort-buttons">
            <button
              className={`sort-btn ${sortBy === 'date' ? 'active' : ''}`}
              onClick={() => setSortBy('date')}
            >
              📅 Date
            </button>
            <button
              className={`sort-btn ${sortBy === 'priority' ? 'active' : ''}`}
              onClick={() => setSortBy('priority')}
            >
              🎯 Priority
            </button>
            <button
              className={`sort-btn ${sortBy === 'due-date' ? 'active' : ''}`}
              onClick={() => setSortBy('due-date')}
            >
              ⏰ Due Date
            </button>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="filters">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All ({todos.length})
          </button>
          <button
            className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
            onClick={() => setFilter('active')}
          >
            Active ({activeCount})
          </button>
          <button
            className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            Completed ({completedCount})
          </button>
        </div>

        {/* Todo List */}
        <div className="todo-list">
          {filteredTodos.length === 0 ? (
            <div className="empty-state">
              <p>✨ No tasks yet. Add one to get started!</p>
            </div>
          ) : (
            <ul>
              {filteredTodos.map(todo => (
                <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''} ${isOverdue(todo.dueDate) && !todo.completed ? 'overdue' : ''}`}>
                  <div className="todo-main">
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleComplete(todo.id)}
                      className="checkbox"
                    />
                    <div className="todo-content">
                      <span className="todo-text">{todo.text}</span>
                      <div className="todo-meta">
                        <span className="priority-badge" style={{ backgroundColor: getPriorityColor(todo.priority) }}>
                          {todo.priority}
                        </span>
                        <span className="category-badge">{todo.category}</span>
                        {todo.dueDate && (
                          <span className={`date-badge ${isOverdue(todo.dueDate) && !todo.completed ? 'overdue-badge' : ''}`}>
                            📅 {new Date(todo.dueDate).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <button
                    className="delete-btn"
                    onClick={() => deleteTodo(todo.id)}
                    aria-label="Delete task"
                  >
                    🗑️
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Action Buttons */}
        {todos.length > 0 && (
          <div className="actions">
            <button
              className="clear-btn"
              onClick={clearCompleted}
              disabled={completedCount === 0}
            >
              Clear Completed ({completedCount})
            </button>
            <button className="export-btn" onClick={exportData}>
              📥 Export
            </button>
            <label className="import-btn">
              📤 Import
              <input
                type="file"
                accept=".json"
                onChange={importData}
                style={{ display: 'none' }}
              />
            </label>
          </div>
        )}

        {/* Stats */}
        {todos.length > 0 && (
          <div className="stats">
            <div className="stat-item">
              <span className="stat-label">Total Tasks:</span>
              <span className="stat-value">{todos.length}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Completed:</span>
              <span className="stat-value">{completedCount} ({completionPercentage}%)</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Active:</span>
              <span className="stat-value">{activeCount}</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${completionPercentage}%` }}></div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
