import { useState } from 'react';
import TaskCard from './components/TaskCard';
import TaskForm from './components/TaskForm';

const seedTasks = [
  { id: 1, title: 'Design homepage layout', description: 'Build a responsive homepage layout with cards and status labels.', status: 'Pending', createdAt: new Date().toISOString() },
  { id: 2, title: 'Write task API contract', description: 'Document the task data shape and basic endpoints.', status: 'In Progress', createdAt: new Date().toISOString() },
  { id: 3, title: 'Review accessibility checklist', description: 'Verify headings, labels and keyboard focus.', status: 'Pending', createdAt: new Date().toISOString() },
  { id: 4, title: 'Prepare deployment notes', description: 'Notes for release and environment configuration.', status: 'In Progress', createdAt: new Date().toISOString() },
];

export default function App() {
  const [tasks, setTasks] = useState(seedTasks);
  const [page, setPage] = useState('dashboard');
  const [filter, setFilter] = useState('All');
  const [dark, setDark] = useState(false);
  const [loading, setLoading] = useState(false);

  const nextId = (items) => (items.length ? Math.max(...items.map((i) => i.id)) + 1 : 1);

  const addTask = (task) => {
    setLoading(true);
    setTimeout(() => {
      setTasks((cur) => [{ id: nextId(cur), ...task, createdAt: new Date().toISOString() }, ...cur]);
      setLoading(false);
      setPage('dashboard');
    }, 250);
  };

  const completeTask = (id) => setTasks((cur) => cur.map((t) => (t.id === id ? { ...t, status: 'Completed' } : t)));
  const deleteTask = (id) => setTasks((cur) => cur.filter((t) => t.id !== id));

  const visible = filter === 'All' ? tasks : tasks.filter((t) => t.status === filter);

  return (
    <div className={dark ? 'app dark' : 'app'}>
      <header className="app-header">
        <div>
          <h1>Project Management Portal</h1>
          <p>Simple task tracking for your project work.</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-secondary" onClick={() => setPage('dashboard')}>Dashboard</button>
          <button className="btn btn-secondary" onClick={() => setPage('add-task')}>Add Task</button>
          <button className="btn btn-toggle" onClick={() => setDark((d) => !d)}>{dark ? 'Light' : 'Dark'}</button>
        </div>
      </header>

      <main className="page-content">
        {page === 'add-task' ? (
          <section>
            <h2>Add a new task</h2>
            <TaskForm onAdd={addTask} />
          </section>
        ) : (
          <section>
            <div className="dashboard-controls">
              <div>
                <label>Filter:</label>
                <select value={filter} onChange={(e) => setFilter(e.target.value)}>
                  <option>All</option>
                  <option>Pending</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                </select>
              </div>
              <div className="stats">Showing {visible.length} tasks</div>
            </div>

            {loading ? (
              <div className="loading-state">Loading tasks...</div>
            ) : visible.length === 0 ? (
              <div className="empty-state"><h2>No tasks</h2><p>Create one on the Add Task page.</p></div>
            ) : (
              <div className="task-grid">
                {visible.map((task) => (
                  <TaskCard key={task.id} task={task} onComplete={completeTask} onDelete={deleteTask} />
                ))}
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}
