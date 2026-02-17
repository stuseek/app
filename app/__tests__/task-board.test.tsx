/**
 * Task Board Component Integration Tests
 * Tests a hypothetical TaskBoard component and related UI behaviour
 */

import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

// ─── Minimal Task Board implementation (self-contained for testing) ───────────

type TaskStatus = 'todo' | 'in-progress' | 'done'
type TaskPriority = 'low' | 'medium' | 'high'

interface Task {
  id: string
  title: string
  description?: string
  status: TaskStatus
  priority: TaskPriority
}

interface TaskCardProps {
  task: Task
  onStatusChange: (id: string, status: TaskStatus) => void
  onDelete: (id: string) => void
}

function TaskCard({ task, onStatusChange, onDelete }: TaskCardProps) {
  const statusOptions: TaskStatus[] = ['todo', 'in-progress', 'done']
  return (
    <div data-testid={`task-card-${task.id}`} className={`task-card priority-${task.priority}`}>
      <h3 data-testid={`task-title-${task.id}`}>{task.title}</h3>
      {task.description && (
        <p data-testid={`task-desc-${task.id}`}>{task.description}</p>
      )}
      <span data-testid={`task-priority-${task.id}`} className={`priority-badge ${task.priority}`}>
        {task.priority}
      </span>
      <select
        data-testid={`task-status-select-${task.id}`}
        value={task.status}
        onChange={(e) => onStatusChange(task.id, e.target.value as TaskStatus)}
        aria-label={`Status for ${task.title}`}
      >
        {statusOptions.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
      <button
        data-testid={`task-delete-${task.id}`}
        onClick={() => onDelete(task.id)}
        aria-label={`Delete ${task.title}`}
      >
        Delete
      </button>
    </div>
  )
}

interface TaskFormProps {
  onAdd: (title: string, priority: TaskPriority) => void
}

function TaskForm({ onAdd }: TaskFormProps) {
  return (
    <form
      data-testid="task-form"
      onSubmit={(e) => {
        e.preventDefault()
        const form = e.currentTarget
        const titleInput = form.elements.namedItem('title') as HTMLInputElement
        const prioritySelect = form.elements.namedItem('priority') as HTMLSelectElement
        const title = titleInput.value.trim()
        if (title) {
          onAdd(title, prioritySelect.value as TaskPriority)
          titleInput.value = ''
        }
      }}
    >
      <input
        name="title"
        data-testid="task-title-input"
        placeholder="Task title"
        required
        aria-label="Task title"
      />
      <select name="priority" data-testid="task-priority-select" aria-label="Priority">
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <button type="submit" data-testid="add-task-btn">
        Add Task
      </button>
    </form>
  )
}

interface TaskBoardProps {
  initialTasks?: Task[]
}

function TaskBoard({ initialTasks = [] }: TaskBoardProps) {
  const [tasks, setTasks] = React.useState<Task[]>(initialTasks)
  const [filter, setFilter] = React.useState<TaskStatus | 'all'>('all')
  const [searchQuery, setSearchQuery] = React.useState('')

  const handleAdd = (title: string, priority: TaskPriority) => {
    setTasks((prev) => [
      ...prev,
      {
        id: `task-${Date.now()}`,
        title,
        priority,
        status: 'todo',
      },
    ])
  }

  const handleStatusChange = (id: string, status: TaskStatus) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)))
  }

  const handleDelete = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  const visible = tasks
    .filter((t) => filter === 'all' || t.status === filter)
    .filter((t) => t.title.toLowerCase().includes(searchQuery.toLowerCase()))

  const done = tasks.filter((t) => t.status === 'done').length
  const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0

  return (
    <div data-testid="task-board">
      <h1>Task Board</h1>

      <div data-testid="task-stats">
        <span data-testid="total-count">{tasks.length} tasks</span>
        <span data-testid="completion-pct">{pct}% complete</span>
      </div>

      <input
        data-testid="search-input"
        placeholder="Search tasks…"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        aria-label="Search tasks"
      />

      <select
        data-testid="status-filter"
        value={filter}
        onChange={(e) => setFilter(e.target.value as TaskStatus | 'all')}
        aria-label="Filter by status"
      >
        <option value="all">All</option>
        <option value="todo">To Do</option>
        <option value="in-progress">In Progress</option>
        <option value="done">Done</option>
      </select>

      <TaskForm onAdd={handleAdd} />

      <div data-testid="task-list">
        {visible.length === 0 ? (
          <p data-testid="empty-state">No tasks found</p>
        ) : (
          visible.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onStatusChange={handleStatusChange}
              onDelete={handleDelete}
            />
          ))
        )}
      </div>
    </div>
  )
}

// We need React for the component (JSX)
import React from 'react'

// ─── Test Helpers ─────────────────────────────────────────────────────────────

const SAMPLE_TASKS: Task[] = [
  { id: '1', title: 'Write unit tests', status: 'todo', priority: 'high' },
  { id: '2', title: 'Fix login bug', status: 'in-progress', priority: 'high', description: 'Auth issue' },
  { id: '3', title: 'Update docs', status: 'done', priority: 'low' },
]

// ─── TaskCard ─────────────────────────────────────────────────────────────────

describe('TaskCard', () => {
  const mockStatusChange = jest.fn()
  const mockDelete = jest.fn()

  afterEach(() => jest.clearAllMocks())

  it('renders task title', () => {
    render(
      <TaskCard
        task={SAMPLE_TASKS[0]}
        onStatusChange={mockStatusChange}
        onDelete={mockDelete}
      />
    )
    expect(screen.getByTestId('task-title-1')).toHaveTextContent('Write unit tests')
  })

  it('renders priority badge', () => {
    render(
      <TaskCard
        task={SAMPLE_TASKS[0]}
        onStatusChange={mockStatusChange}
        onDelete={mockDelete}
      />
    )
    expect(screen.getByTestId('task-priority-1')).toHaveTextContent('high')
  })

  it('renders description when present', () => {
    render(
      <TaskCard
        task={SAMPLE_TASKS[1]}
        onStatusChange={mockStatusChange}
        onDelete={mockDelete}
      />
    )
    expect(screen.getByTestId('task-desc-2')).toHaveTextContent('Auth issue')
  })

  it('does not render description when absent', () => {
    render(
      <TaskCard
        task={SAMPLE_TASKS[0]}
        onStatusChange={mockStatusChange}
        onDelete={mockDelete}
      />
    )
    expect(screen.queryByTestId('task-desc-1')).not.toBeInTheDocument()
  })

  it('calls onStatusChange when status is changed', async () => {
    render(
      <TaskCard
        task={SAMPLE_TASKS[0]}
        onStatusChange={mockStatusChange}
        onDelete={mockDelete}
      />
    )
    const select = screen.getByTestId('task-status-select-1')
    fireEvent.change(select, { target: { value: 'done' } })
    expect(mockStatusChange).toHaveBeenCalledWith('1', 'done')
  })

  it('calls onDelete when delete button is clicked', () => {
    render(
      <TaskCard
        task={SAMPLE_TASKS[0]}
        onStatusChange={mockStatusChange}
        onDelete={mockDelete}
      />
    )
    fireEvent.click(screen.getByTestId('task-delete-1'))
    expect(mockDelete).toHaveBeenCalledWith('1')
  })

  it('has accessible label on status select', () => {
    render(
      <TaskCard
        task={SAMPLE_TASKS[0]}
        onStatusChange={mockStatusChange}
        onDelete={mockDelete}
      />
    )
    expect(screen.getByLabelText(/Status for Write unit tests/i)).toBeInTheDocument()
  })

  it('has accessible label on delete button', () => {
    render(
      <TaskCard
        task={SAMPLE_TASKS[0]}
        onStatusChange={mockStatusChange}
        onDelete={mockDelete}
      />
    )
    expect(screen.getByLabelText(/Delete Write unit tests/i)).toBeInTheDocument()
  })

  it('applies priority class to card', () => {
    render(
      <TaskCard
        task={SAMPLE_TASKS[0]}
        onStatusChange={mockStatusChange}
        onDelete={mockDelete}
      />
    )
    expect(screen.getByTestId('task-card-1')).toHaveClass('priority-high')
  })
})

// ─── TaskForm ─────────────────────────────────────────────────────────────────

describe('TaskForm', () => {
  const mockAdd = jest.fn()

  afterEach(() => jest.clearAllMocks())

  it('renders title input and submit button', () => {
    render(<TaskForm onAdd={mockAdd} />)
    expect(screen.getByTestId('task-title-input')).toBeInTheDocument()
    expect(screen.getByTestId('add-task-btn')).toBeInTheDocument()
  })

  it('renders priority select with options', () => {
    render(<TaskForm onAdd={mockAdd} />)
    const select = screen.getByTestId('task-priority-select')
    expect(select).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'High' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Medium' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Low' })).toBeInTheDocument()
  })

  it('calls onAdd with correct values on submit', async () => {
    render(<TaskForm onAdd={mockAdd} />)
    const input = screen.getByTestId('task-title-input')
    const select = screen.getByTestId('task-priority-select')
    await userEvent.type(input, 'New Task')
    await userEvent.selectOptions(select, 'high')
    fireEvent.submit(screen.getByTestId('task-form'))
    expect(mockAdd).toHaveBeenCalledWith('New Task', 'high')
  })

  it('clears input after submission', async () => {
    render(<TaskForm onAdd={mockAdd} />)
    const input = screen.getByTestId('task-title-input') as HTMLInputElement
    await userEvent.type(input, 'Task to clear')
    fireEvent.submit(screen.getByTestId('task-form'))
    expect(input.value).toBe('')
  })

  it('does not call onAdd when title is empty', () => {
    render(<TaskForm onAdd={mockAdd} />)
    fireEvent.submit(screen.getByTestId('task-form'))
    expect(mockAdd).not.toHaveBeenCalled()
  })

  it('does not call onAdd when title is only whitespace', async () => {
    render(<TaskForm onAdd={mockAdd} />)
    const input = screen.getByTestId('task-title-input')
    await userEvent.type(input, '   ')
    fireEvent.submit(screen.getByTestId('task-form'))
    expect(mockAdd).not.toHaveBeenCalled()
  })
})

// ─── TaskBoard ─────────────────────────────────────────────────────────────────

describe('TaskBoard', () => {
  describe('Rendering', () => {
    it('renders the board heading', () => {
      render(<TaskBoard />)
      expect(screen.getByText('Task Board')).toBeInTheDocument()
    })

    it('renders empty state when no tasks', () => {
      render(<TaskBoard />)
      expect(screen.getByTestId('empty-state')).toBeInTheDocument()
    })

    it('renders initial tasks', () => {
      render(<TaskBoard initialTasks={SAMPLE_TASKS} />)
      expect(screen.getByTestId('task-card-1')).toBeInTheDocument()
      expect(screen.getByTestId('task-card-2')).toBeInTheDocument()
      expect(screen.getByTestId('task-card-3')).toBeInTheDocument()
    })

    it('shows correct total count', () => {
      render(<TaskBoard initialTasks={SAMPLE_TASKS} />)
      expect(screen.getByTestId('total-count')).toHaveTextContent('3 tasks')
    })

    it('shows 0 tasks on empty board', () => {
      render(<TaskBoard />)
      expect(screen.getByTestId('total-count')).toHaveTextContent('0 tasks')
    })

    it('shows correct completion percentage', () => {
      render(<TaskBoard initialTasks={SAMPLE_TASKS} />)
      // 1 of 3 done = 33%
      expect(screen.getByTestId('completion-pct')).toHaveTextContent('33% complete')
    })

    it('shows 0% for empty board', () => {
      render(<TaskBoard />)
      expect(screen.getByTestId('completion-pct')).toHaveTextContent('0% complete')
    })
  })

  describe('Adding tasks', () => {
    it('adds a new task when form is submitted', async () => {
      render(<TaskBoard />)
      const input = screen.getByTestId('task-title-input')
      await userEvent.type(input, 'My new task')
      fireEvent.submit(screen.getByTestId('task-form'))
      expect(screen.getByText('My new task')).toBeInTheDocument()
    })

    it('increments the total count after adding a task', async () => {
      render(<TaskBoard initialTasks={SAMPLE_TASKS} />)
      const input = screen.getByTestId('task-title-input')
      await userEvent.type(input, 'Extra task')
      fireEvent.submit(screen.getByTestId('task-form'))
      expect(screen.getByTestId('total-count')).toHaveTextContent('4 tasks')
    })

    it('new task starts with todo status', async () => {
      render(<TaskBoard />)
      const input = screen.getByTestId('task-title-input')
      await userEvent.type(input, 'Brand new')
      fireEvent.submit(screen.getByTestId('task-form'))
      const newCard = screen.getAllByRole('combobox').find(
        (el) => (el as HTMLSelectElement).value === 'todo'
      )
      expect(newCard).toBeDefined()
    })
  })

  describe('Deleting tasks', () => {
    it('removes a task when delete is clicked', () => {
      render(<TaskBoard initialTasks={SAMPLE_TASKS} />)
      fireEvent.click(screen.getByTestId('task-delete-1'))
      expect(screen.queryByTestId('task-card-1')).not.toBeInTheDocument()
    })

    it('updates total count after deletion', () => {
      render(<TaskBoard initialTasks={SAMPLE_TASKS} />)
      fireEvent.click(screen.getByTestId('task-delete-1'))
      expect(screen.getByTestId('total-count')).toHaveTextContent('2 tasks')
    })

    it('shows empty state after deleting all tasks', () => {
      const single = [SAMPLE_TASKS[0]]
      render(<TaskBoard initialTasks={single} />)
      fireEvent.click(screen.getByTestId('task-delete-1'))
      expect(screen.getByTestId('empty-state')).toBeInTheDocument()
    })
  })

  describe('Status changes', () => {
    it('updates task status when select changes', () => {
      render(<TaskBoard initialTasks={SAMPLE_TASKS} />)
      const select = screen.getByTestId('task-status-select-1')
      fireEvent.change(select, { target: { value: 'done' } })
      expect((select as HTMLSelectElement).value).toBe('done')
    })

    it('recalculates completion % after marking task done', () => {
      render(<TaskBoard initialTasks={SAMPLE_TASKS} />)
      // Currently 1/3 done = 33%
      fireEvent.change(screen.getByTestId('task-status-select-1'), {
        target: { value: 'done' },
      })
      // Now 2/3 done = 67%
      expect(screen.getByTestId('completion-pct')).toHaveTextContent('67% complete')
    })
  })

  describe('Search', () => {
    it('filters tasks by search query', async () => {
      render(<TaskBoard initialTasks={SAMPLE_TASKS} />)
      const search = screen.getByTestId('search-input')
      await userEvent.type(search, 'login')
      expect(screen.getByTestId('task-card-2')).toBeInTheDocument()
      expect(screen.queryByTestId('task-card-1')).not.toBeInTheDocument()
    })

    it('shows empty state when search matches nothing', async () => {
      render(<TaskBoard initialTasks={SAMPLE_TASKS} />)
      const search = screen.getByTestId('search-input')
      await userEvent.type(search, 'xyzzy-no-match')
      expect(screen.getByTestId('empty-state')).toBeInTheDocument()
    })

    it('is case-insensitive', async () => {
      render(<TaskBoard initialTasks={SAMPLE_TASKS} />)
      const search = screen.getByTestId('search-input')
      await userEvent.type(search, 'WRITE')
      expect(screen.getByTestId('task-card-1')).toBeInTheDocument()
    })

    it('shows all tasks when search is cleared', async () => {
      render(<TaskBoard initialTasks={SAMPLE_TASKS} />)
      const search = screen.getByTestId('search-input')
      await userEvent.type(search, 'login')
      await userEvent.clear(search)
      expect(screen.getAllByTestId(/^task-card-/)).toHaveLength(3)
    })
  })

  describe('Status filter', () => {
    it('shows only todo tasks when filtered', () => {
      render(<TaskBoard initialTasks={SAMPLE_TASKS} />)
      const filter = screen.getByTestId('status-filter')
      fireEvent.change(filter, { target: { value: 'todo' } })
      expect(screen.getByTestId('task-card-1')).toBeInTheDocument()
      expect(screen.queryByTestId('task-card-2')).not.toBeInTheDocument()
      expect(screen.queryByTestId('task-card-3')).not.toBeInTheDocument()
    })

    it('shows only in-progress tasks when filtered', () => {
      render(<TaskBoard initialTasks={SAMPLE_TASKS} />)
      fireEvent.change(screen.getByTestId('status-filter'), {
        target: { value: 'in-progress' },
      })
      expect(screen.getByTestId('task-card-2')).toBeInTheDocument()
      expect(screen.queryByTestId('task-card-1')).not.toBeInTheDocument()
    })

    it('shows only done tasks when filtered', () => {
      render(<TaskBoard initialTasks={SAMPLE_TASKS} />)
      fireEvent.change(screen.getByTestId('status-filter'), {
        target: { value: 'done' },
      })
      expect(screen.getByTestId('task-card-3')).toBeInTheDocument()
      expect(screen.queryByTestId('task-card-1')).not.toBeInTheDocument()
    })

    it('shows all tasks when filter is set to all', () => {
      render(<TaskBoard initialTasks={SAMPLE_TASKS} />)
      // First filter to done
      fireEvent.change(screen.getByTestId('status-filter'), {
        target: { value: 'done' },
      })
      // Then reset to all
      fireEvent.change(screen.getByTestId('status-filter'), {
        target: { value: 'all' },
      })
      expect(screen.getAllByTestId(/^task-card-/)).toHaveLength(3)
    })

    it('shows empty state when filter has no matching tasks', () => {
      const onlyTodo = [SAMPLE_TASKS[0]]
      render(<TaskBoard initialTasks={onlyTodo} />)
      fireEvent.change(screen.getByTestId('status-filter'), {
        target: { value: 'done' },
      })
      expect(screen.getByTestId('empty-state')).toBeInTheDocument()
    })
  })

  describe('Accessibility', () => {
    it('has accessible search input', () => {
      render(<TaskBoard />)
      expect(screen.getByLabelText('Search tasks')).toBeInTheDocument()
    })

    it('has accessible status filter', () => {
      render(<TaskBoard />)
      expect(screen.getByLabelText('Filter by status')).toBeInTheDocument()
    })

    it('has accessible task title input', () => {
      render(<TaskBoard />)
      expect(screen.getByLabelText('Task title')).toBeInTheDocument()
    })

    it('has accessible priority selector', () => {
      render(<TaskBoard />)
      expect(screen.getByLabelText('Priority')).toBeInTheDocument()
    })
  })

  describe('Edge Cases', () => {
    it('handles a very long task title gracefully', async () => {
      render(<TaskBoard />)
      const longTitle = 'A'.repeat(200)
      const input = screen.getByTestId('task-title-input')
      await userEvent.type(input, longTitle)
      fireEvent.submit(screen.getByTestId('task-form'))
      expect(screen.getByText(longTitle)).toBeInTheDocument()
    })

    it('handles special characters in task title', async () => {
      render(<TaskBoard />)
      const title = 'Task <script>alert(1)</script>'
      const input = screen.getByTestId('task-title-input')
      await userEvent.type(input, title)
      fireEvent.submit(screen.getByTestId('task-form'))
      // Should display as text, not execute script
      expect(screen.getByText(title)).toBeInTheDocument()
    })

    it('handles rapid additions without errors', async () => {
      render(<TaskBoard />)
      for (let i = 0; i < 5; i++) {
        const input = screen.getByTestId('task-title-input')
        await userEvent.type(input, `Task ${i}`)
        fireEvent.submit(screen.getByTestId('task-form'))
      }
      expect(screen.getAllByTestId(/^task-card-/)).toHaveLength(5)
    })
  })
})
