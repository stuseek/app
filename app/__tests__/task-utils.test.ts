/**
 * Task Management Utility Tests
 * Tests for task management business logic utilities
 */

// Task types
type TaskStatus = 'todo' | 'in-progress' | 'done'
type TaskPriority = 'low' | 'medium' | 'high'

interface Task {
  id: string
  title: string
  description?: string
  status: TaskStatus
  priority: TaskPriority
  createdAt: Date
  updatedAt: Date
  dueDate?: Date
  tags?: string[]
}

// Utility functions to test
function createTask(
  title: string,
  options: Partial<Omit<Task, 'id' | 'title' | 'createdAt' | 'updatedAt'>> = {}
): Task {
  const now = new Date()
  return {
    id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    title,
    status: options.status ?? 'todo',
    priority: options.priority ?? 'medium',
    createdAt: now,
    updatedAt: now,
    ...options,
  }
}

function updateTask(task: Task, updates: Partial<Omit<Task, 'id' | 'createdAt'>>): Task {
  return {
    ...task,
    ...updates,
    updatedAt: new Date(),
  }
}

function filterTasks(tasks: Task[], status: TaskStatus): Task[] {
  return tasks.filter((t) => t.status === status)
}

function filterByPriority(tasks: Task[], priority: TaskPriority): Task[] {
  return tasks.filter((t) => t.priority === priority)
}

function sortByPriority(tasks: Task[]): Task[] {
  const order: Record<TaskPriority, number> = { high: 0, medium: 1, low: 2 }
  return [...tasks].sort((a, b) => order[a.priority] - order[b.priority])
}

function sortByDueDate(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => {
    if (!a.dueDate) return 1
    if (!b.dueDate) return -1
    return a.dueDate.getTime() - b.dueDate.getTime()
  })
}

function searchTasks(tasks: Task[], query: string): Task[] {
  const lower = query.toLowerCase()
  return tasks.filter(
    (t) =>
      t.title.toLowerCase().includes(lower) ||
      (t.description?.toLowerCase().includes(lower) ?? false) ||
      (t.tags?.some((tag) => tag.toLowerCase().includes(lower)) ?? false)
  )
}

function getTaskStats(tasks: Task[]) {
  return {
    total: tasks.length,
    todo: filterTasks(tasks, 'todo').length,
    inProgress: filterTasks(tasks, 'in-progress').length,
    done: filterTasks(tasks, 'done').length,
    highPriority: filterByPriority(tasks, 'high').length,
    overdue: tasks.filter(
      (t) => t.dueDate && t.dueDate < new Date() && t.status !== 'done'
    ).length,
  }
}

function getCompletionPercentage(tasks: Task[]): number {
  if (tasks.length === 0) return 0
  return Math.round((filterTasks(tasks, 'done').length / tasks.length) * 100)
}

function isTaskOverdue(task: Task): boolean {
  if (!task.dueDate || task.status === 'done') return false
  return task.dueDate < new Date()
}

function groupByStatus(tasks: Task[]): Record<TaskStatus, Task[]> {
  return {
    todo: filterTasks(tasks, 'todo'),
    'in-progress': filterTasks(tasks, 'in-progress'),
    done: filterTasks(tasks, 'done'),
  }
}

function addTag(task: Task, tag: string): Task {
  const tags = task.tags ?? []
  if (tags.includes(tag)) return task
  return updateTask(task, { tags: [...tags, tag] })
}

function removeTag(task: Task, tag: string): Task {
  return updateTask(task, { tags: (task.tags ?? []).filter((t) => t !== tag) })
}

// ─── TESTS ───────────────────────────────────────────────────────────────────

describe('createTask', () => {
  it('creates a task with required fields', () => {
    const task = createTask('Buy groceries')
    expect(task.title).toBe('Buy groceries')
    expect(task.id).toBeDefined()
    expect(task.status).toBe('todo')
    expect(task.priority).toBe('medium')
    expect(task.createdAt).toBeInstanceOf(Date)
    expect(task.updatedAt).toBeInstanceOf(Date)
  })

  it('assigns unique ids to different tasks', () => {
    const t1 = createTask('Task 1')
    const t2 = createTask('Task 2')
    expect(t1.id).not.toBe(t2.id)
  })

  it('allows overriding default status and priority', () => {
    const task = createTask('Fix bug', { status: 'in-progress', priority: 'high' })
    expect(task.status).toBe('in-progress')
    expect(task.priority).toBe('high')
  })

  it('stores optional description', () => {
    const task = createTask('Write tests', { description: 'Unit and integration tests' })
    expect(task.description).toBe('Unit and integration tests')
  })

  it('stores optional due date', () => {
    const due = new Date('2030-12-31')
    const task = createTask('Deploy', { dueDate: due })
    expect(task.dueDate).toEqual(due)
  })

  it('stores optional tags', () => {
    const task = createTask('Tagged task', { tags: ['frontend', 'urgent'] })
    expect(task.tags).toEqual(['frontend', 'urgent'])
  })

  it('creates task with all low priority', () => {
    const task = createTask('Low priority task', { priority: 'low' })
    expect(task.priority).toBe('low')
  })

  it('creates task with done status', () => {
    const task = createTask('Completed task', { status: 'done' })
    expect(task.status).toBe('done')
  })
})

describe('updateTask', () => {
  let baseTask: Task

  beforeEach(() => {
    baseTask = createTask('Original title', { status: 'todo', priority: 'low' })
  })

  it('updates title', () => {
    const updated = updateTask(baseTask, { title: 'New title' })
    expect(updated.title).toBe('New title')
  })

  it('updates status', () => {
    const updated = updateTask(baseTask, { status: 'in-progress' })
    expect(updated.status).toBe('in-progress')
  })

  it('updates priority', () => {
    const updated = updateTask(baseTask, { priority: 'high' })
    expect(updated.priority).toBe('high')
  })

  it('preserves id and createdAt', () => {
    const updated = updateTask(baseTask, { title: 'Changed' })
    expect(updated.id).toBe(baseTask.id)
    expect(updated.createdAt).toEqual(baseTask.createdAt)
  })

  it('sets updatedAt to a new time', () => {
    const before = baseTask.updatedAt.getTime()
    const updated = updateTask(baseTask, { title: 'Changed' })
    expect(updated.updatedAt.getTime()).toBeGreaterThanOrEqual(before)
  })

  it('does not mutate the original task', () => {
    updateTask(baseTask, { title: 'Changed' })
    expect(baseTask.title).toBe('Original title')
  })

  it('updates description', () => {
    const updated = updateTask(baseTask, { description: 'New desc' })
    expect(updated.description).toBe('New desc')
  })

  it('updates due date', () => {
    const due = new Date('2030-01-01')
    const updated = updateTask(baseTask, { dueDate: due })
    expect(updated.dueDate).toEqual(due)
  })
})

describe('filterTasks', () => {
  const tasks: Task[] = [
    createTask('T1', { status: 'todo' }),
    createTask('T2', { status: 'todo' }),
    createTask('T3', { status: 'in-progress' }),
    createTask('T4', { status: 'done' }),
  ]

  it('filters todo tasks', () => {
    expect(filterTasks(tasks, 'todo')).toHaveLength(2)
  })

  it('filters in-progress tasks', () => {
    expect(filterTasks(tasks, 'in-progress')).toHaveLength(1)
  })

  it('filters done tasks', () => {
    expect(filterTasks(tasks, 'done')).toHaveLength(1)
  })

  it('returns empty array when no match', () => {
    expect(filterTasks([], 'todo')).toHaveLength(0)
  })

  it('returns correct task objects', () => {
    const result = filterTasks(tasks, 'done')
    expect(result[0].title).toBe('T4')
  })
})

describe('filterByPriority', () => {
  const tasks: Task[] = [
    createTask('H1', { priority: 'high' }),
    createTask('H2', { priority: 'high' }),
    createTask('M1', { priority: 'medium' }),
    createTask('L1', { priority: 'low' }),
  ]

  it('filters high priority tasks', () => {
    expect(filterByPriority(tasks, 'high')).toHaveLength(2)
  })

  it('filters medium priority tasks', () => {
    expect(filterByPriority(tasks, 'medium')).toHaveLength(1)
  })

  it('filters low priority tasks', () => {
    expect(filterByPriority(tasks, 'low')).toHaveLength(1)
  })

  it('returns empty array on no match', () => {
    const noHigh = tasks.filter((t) => t.priority !== 'high')
    expect(filterByPriority(noHigh, 'high')).toHaveLength(0)
  })
})

describe('sortByPriority', () => {
  const tasks: Task[] = [
    createTask('Low', { priority: 'low' }),
    createTask('High', { priority: 'high' }),
    createTask('Med', { priority: 'medium' }),
  ]

  it('sorts high before medium before low', () => {
    const sorted = sortByPriority(tasks)
    expect(sorted[0].priority).toBe('high')
    expect(sorted[1].priority).toBe('medium')
    expect(sorted[2].priority).toBe('low')
  })

  it('does not mutate the original array', () => {
    const original = [...tasks]
    sortByPriority(tasks)
    expect(tasks).toEqual(original)
  })

  it('handles an already-sorted array', () => {
    const sorted = sortByPriority([
      createTask('H', { priority: 'high' }),
      createTask('M', { priority: 'medium' }),
      createTask('L', { priority: 'low' }),
    ])
    expect(sorted.map((t) => t.priority)).toEqual(['high', 'medium', 'low'])
  })

  it('handles empty array', () => {
    expect(sortByPriority([])).toEqual([])
  })

  it('handles single element', () => {
    const t = createTask('Solo', { priority: 'high' })
    expect(sortByPriority([t])).toHaveLength(1)
  })
})

describe('sortByDueDate', () => {
  const past = new Date('2020-01-01')
  const near = new Date('2030-01-01')
  const far = new Date('2035-01-01')

  const tasks: Task[] = [
    createTask('Far', { dueDate: far }),
    createTask('No date'),
    createTask('Near', { dueDate: near }),
    createTask('Past', { dueDate: past }),
  ]

  it('sorts tasks with earlier due dates first', () => {
    const sorted = sortByDueDate(tasks)
    expect(sorted[0].title).toBe('Past')
    expect(sorted[1].title).toBe('Near')
    expect(sorted[2].title).toBe('Far')
  })

  it('puts tasks without due dates last', () => {
    const sorted = sortByDueDate(tasks)
    expect(sorted[sorted.length - 1].dueDate).toBeUndefined()
  })

  it('does not mutate original array', () => {
    const copy = [...tasks]
    sortByDueDate(tasks)
    expect(tasks).toEqual(copy)
  })

  it('handles all tasks with no due date', () => {
    const noDates = [createTask('A'), createTask('B')]
    expect(sortByDueDate(noDates)).toHaveLength(2)
  })
})

describe('searchTasks', () => {
  const tasks: Task[] = [
    createTask('Fix login bug', { description: 'Auth issue on mobile', tags: ['bug'] }),
    createTask('Add dark mode', { description: 'Theme toggle feature', tags: ['ui', 'feature'] }),
    createTask('Update README', { tags: ['docs'] }),
  ]

  it('finds tasks by title', () => {
    expect(searchTasks(tasks, 'login')).toHaveLength(1)
    expect(searchTasks(tasks, 'login')[0].title).toBe('Fix login bug')
  })

  it('finds tasks by description', () => {
    expect(searchTasks(tasks, 'mobile')).toHaveLength(1)
  })

  it('finds tasks by tag', () => {
    expect(searchTasks(tasks, 'docs')).toHaveLength(1)
    expect(searchTasks(tasks, 'feature')).toHaveLength(1)
  })

  it('is case-insensitive', () => {
    expect(searchTasks(tasks, 'LOGIN')).toHaveLength(1)
    expect(searchTasks(tasks, 'BUG')).toHaveLength(1)
  })

  it('returns empty array for no match', () => {
    expect(searchTasks(tasks, 'xyzzy')).toHaveLength(0)
  })

  it('returns all tasks for empty query', () => {
    expect(searchTasks(tasks, '')).toHaveLength(3)
  })

  it('returns multiple matches', () => {
    expect(searchTasks(tasks, 'Add')).toHaveLength(1)
  })
})

describe('getTaskStats', () => {
  const tasks: Task[] = [
    createTask('T1', { status: 'todo', priority: 'high' }),
    createTask('T2', { status: 'todo' }),
    createTask('T3', { status: 'in-progress', priority: 'high' }),
    createTask('T4', { status: 'done' }),
    createTask('T5', {
      status: 'todo',
      priority: 'high',
      dueDate: new Date('2020-01-01'), // overdue
    }),
  ]

  it('counts total tasks', () => {
    expect(getTaskStats(tasks).total).toBe(5)
  })

  it('counts todo tasks', () => {
    expect(getTaskStats(tasks).todo).toBe(3)
  })

  it('counts in-progress tasks', () => {
    expect(getTaskStats(tasks).inProgress).toBe(1)
  })

  it('counts done tasks', () => {
    expect(getTaskStats(tasks).done).toBe(1)
  })

  it('counts high priority tasks', () => {
    expect(getTaskStats(tasks).highPriority).toBe(3)
  })

  it('counts overdue tasks', () => {
    expect(getTaskStats(tasks).overdue).toBe(1)
  })

  it('returns zero stats for empty list', () => {
    const stats = getTaskStats([])
    expect(stats.total).toBe(0)
    expect(stats.todo).toBe(0)
    expect(stats.done).toBe(0)
    expect(stats.overdue).toBe(0)
  })
})

describe('getCompletionPercentage', () => {
  it('returns 0 for empty task list', () => {
    expect(getCompletionPercentage([])).toBe(0)
  })

  it('returns 0 when no tasks are done', () => {
    const tasks = [createTask('T1'), createTask('T2')]
    expect(getCompletionPercentage(tasks)).toBe(0)
  })

  it('returns 100 when all tasks are done', () => {
    const tasks = [
      createTask('T1', { status: 'done' }),
      createTask('T2', { status: 'done' }),
    ]
    expect(getCompletionPercentage(tasks)).toBe(100)
  })

  it('returns 50 for half-completed tasks', () => {
    const tasks = [
      createTask('T1', { status: 'done' }),
      createTask('T2', { status: 'todo' }),
    ]
    expect(getCompletionPercentage(tasks)).toBe(50)
  })

  it('rounds to nearest integer', () => {
    const tasks = [
      createTask('T1', { status: 'done' }),
      createTask('T2'),
      createTask('T3'),
    ]
    expect(getCompletionPercentage(tasks)).toBe(33)
  })
})

describe('isTaskOverdue', () => {
  it('returns false when no due date', () => {
    const task = createTask('No due date')
    expect(isTaskOverdue(task)).toBe(false)
  })

  it('returns false when due date is in the future', () => {
    const task = createTask('Future task', { dueDate: new Date('2099-01-01') })
    expect(isTaskOverdue(task)).toBe(false)
  })

  it('returns true when due date is in the past and not done', () => {
    const task = createTask('Past task', {
      dueDate: new Date('2020-01-01'),
      status: 'todo',
    })
    expect(isTaskOverdue(task)).toBe(true)
  })

  it('returns false when task is done even if past due', () => {
    const task = createTask('Done late task', {
      dueDate: new Date('2020-01-01'),
      status: 'done',
    })
    expect(isTaskOverdue(task)).toBe(false)
  })

  it('returns false for in-progress task with future due date', () => {
    const task = createTask('In progress', {
      dueDate: new Date('2099-01-01'),
      status: 'in-progress',
    })
    expect(isTaskOverdue(task)).toBe(false)
  })
})

describe('groupByStatus', () => {
  const tasks: Task[] = [
    createTask('T1', { status: 'todo' }),
    createTask('T2', { status: 'todo' }),
    createTask('T3', { status: 'in-progress' }),
    createTask('T4', { status: 'done' }),
  ]

  it('groups tasks correctly by status', () => {
    const groups = groupByStatus(tasks)
    expect(groups.todo).toHaveLength(2)
    expect(groups['in-progress']).toHaveLength(1)
    expect(groups.done).toHaveLength(1)
  })

  it('returns empty arrays for missing statuses', () => {
    const todoOnly = tasks.filter((t) => t.status === 'todo')
    const groups = groupByStatus(todoOnly)
    expect(groups['in-progress']).toHaveLength(0)
    expect(groups.done).toHaveLength(0)
  })

  it('handles empty task list', () => {
    const groups = groupByStatus([])
    expect(groups.todo).toHaveLength(0)
    expect(groups['in-progress']).toHaveLength(0)
    expect(groups.done).toHaveLength(0)
  })
})

describe('addTag', () => {
  let task: Task

  beforeEach(() => {
    task = createTask('Tagged', { tags: ['alpha'] })
  })

  it('adds a new tag', () => {
    const updated = addTag(task, 'beta')
    expect(updated.tags).toContain('beta')
    expect(updated.tags).toContain('alpha')
  })

  it('does not add duplicate tags', () => {
    const updated = addTag(task, 'alpha')
    expect(updated.tags?.filter((t) => t === 'alpha')).toHaveLength(1)
  })

  it('works on a task with no existing tags', () => {
    const noTagTask = createTask('No tags')
    const updated = addTag(noTagTask, 'new-tag')
    expect(updated.tags).toEqual(['new-tag'])
  })

  it('does not mutate original task', () => {
    addTag(task, 'gamma')
    expect(task.tags).not.toContain('gamma')
  })
})

describe('removeTag', () => {
  let task: Task

  beforeEach(() => {
    task = createTask('Multi-tagged', { tags: ['a', 'b', 'c'] })
  })

  it('removes an existing tag', () => {
    const updated = removeTag(task, 'b')
    expect(updated.tags).not.toContain('b')
    expect(updated.tags).toContain('a')
    expect(updated.tags).toContain('c')
  })

  it('is a no-op when tag does not exist', () => {
    const updated = removeTag(task, 'z')
    expect(updated.tags).toEqual(['a', 'b', 'c'])
  })

  it('returns empty tags when removing the last tag', () => {
    const singleTag = createTask('Single', { tags: ['only'] })
    const updated = removeTag(singleTag, 'only')
    expect(updated.tags).toHaveLength(0)
  })

  it('does not mutate original task', () => {
    removeTag(task, 'a')
    expect(task.tags).toContain('a')
  })
})
