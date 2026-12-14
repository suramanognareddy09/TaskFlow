
import React, { useEffect, useMemo, useState } from 'react';
import {
  Layers,
  CheckCircle2,
  Clock3,
  AlertCircle,
  Plus,
  ListTodo,
  Search
} from 'lucide-react';

import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import StatsCard from '../components/StatsCard';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import Calendar from './Calendar';

const sampleTasks = [
  {
    id: 1,
    title: 'Complete React Project',
    description: 'Finish the TaskFlow application UI and functionality.',
    priority: 'High',
    status: 'In Progress',
    dueDate: '2026-12-18'
  },
  {
    id: 2,
    title: 'Prepare for Placement',
    description: 'Revise programming concepts and aptitude questions.',
    priority: 'High',
    status: 'Pending',
    dueDate: '2026-12-15'
  },
  {
    id: 3,
    title: 'Update Resume',
    description: 'Improve technical skills and project descriptions.',
    priority: 'Medium',
    status: 'Completed',
    dueDate: '2026-12-10'
  },
  {
    id: 4,
    title: 'Learn JavaScript',
    description: 'Practice ES6 concepts and solve coding problems.',
    priority: 'Low',
    status: 'Pending',
    dueDate: '2026-12-20'
  }
];

const Dashboard = () => {
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem('taskflow-tasks');
      return savedTasks ? JSON.parse(savedTasks) : sampleTasks;
    } catch {
      return sampleTasks;
    }
  });

  const [activeItem, setActiveItem] = useState('Overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activePriority, setActivePriority] = useState('All');
  const [sortBy, setSortBy] = useState('dueDateAsc');
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    localStorage.setItem('taskflow-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const today = new Date().toISOString().split('T')[0];

  const completedCount = tasks.filter(
    task => task.status === 'Completed'
  ).length;

  const pendingCount = tasks.filter(
    task => task.status === 'Pending'
  ).length;

  const overdueCount = tasks.filter(
    task =>
      task.dueDate &&
      task.dueDate < today &&
      task.status !== 'Completed'
  ).length;

  const progress = tasks.length
    ? Math.round((completedCount / tasks.length) * 100)
    : 0;

  const filteredTasks = useMemo(() => {
    const filtered = tasks.filter(task => {
      const matchesSearch =
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        activeItem === 'Overview' ||
        activeItem === 'My Tasks' ||
        activeItem === 'Calendar' ||
        activeItem === 'Settings' ||
        (activeItem === 'Completed' && task.status === 'Completed') ||
        (activeItem === 'Pending' && task.status === 'Pending') ||
        (activeItem === 'In Progress' && task.status === 'In Progress');

      const matchesPriority =
        activePriority === 'All' ||
        task.priority === activePriority;

      return matchesSearch && matchesCategory && matchesPriority;
    });

    return filtered.sort((a, b) => {
      if (sortBy === 'dueDateAsc') {
        return (a.dueDate || '9999-12-31').localeCompare(
          b.dueDate || '9999-12-31'
        );
      }

      if (sortBy === 'dueDateDesc') {
        return (b.dueDate || '').localeCompare(a.dueDate || '');
      }

      if (sortBy === 'priority') {
        const priorityOrder = { High: 1, Medium: 2, Low: 3 };
        return (priorityOrder[a.priority] || 4) -
          (priorityOrder[b.priority] || 4);
      }

      return 0;
    });
  }, [tasks, activeItem, searchQuery, activePriority, sortBy]);

  const handleNavigate = (item) => {
    setIsSidebarOpen(false);

    if (item === 'Create Task') {
      setEditingTask(null);
      setShowForm(true);
      return;
    }

    setActiveItem(item);
  };

  const handleSaveTask = (taskData) => {
    if (editingTask) {
      setTasks(previous =>
        previous.map(task =>
          task.id === editingTask.id
            ? { ...taskData, id: editingTask.id }
            : task
        )
      );
    } else {
      setTasks(previous => [
        { ...taskData, id: Date.now() },
        ...previous
      ]);
    }

    setShowForm(false);
    setEditingTask(null);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleDeleteTask = (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this task?'
    );

    if (confirmed) {
      setTasks(previous => previous.filter(task => task.id !== id));
    }
  };

  const handleStatusChange = (id, status) => {
    setTasks(previous =>
      previous.map(task =>
        task.id === id ? { ...task, status } : task
      )
    );
  };

  const pageTitle = activeItem === 'Overview'
    ? 'Your Overview'
    : activeItem;

  return (
    <div className="taskflow-app">

      <Sidebar
        activeItem={activeItem}
        onNavigate={handleNavigate}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <main className="dashboard-main">

        <Header
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        {activeItem === 'Calendar' ? (
  <Calendar tasks={tasks} />
) : (
  <section className="dashboard-content">

            <div className="dashboard-section-heading">
              <div>
                <span className="section-eyebrow">
                  YOUR WORKSPACE
                </span>
                <h2>{pageTitle}</h2>
                <p>Stay organized and make every day count.</p>
              </div>

              <button
                className="dashboard-add-btn"
                onClick={() => handleNavigate('Create Task')}
              >
                <Plus size={18} />
                Add New Task
              </button>
            </div>

            <section className="stats-grid">

              <StatsCard
                title="Total Tasks"
                value={tasks.length}
                subtitle="Tasks in your workspace"
                icon={Layers}
                color="#8B72E8"
                background="#F0ECFF"
                progress={100}
              />

              <StatsCard
                title="Completed Tasks"
                value={completedCount}
                subtitle={`${progress}% completion rate`}
                icon={CheckCircle2}
                color="#54B88B"
                background="#E9F8F1"
                progress={progress}
                trend="Done"
              />

              <StatsCard
                title="Pending Tasks"
                value={pendingCount}
                subtitle="Waiting for action"
                icon={Clock3}
                color="#E9B765"
                background="#FFF6E6"
                progress={tasks.length ? pendingCount / tasks.length * 100 : 0}
              />

              <StatsCard
                title="Overdue Tasks"
                value={overdueCount}
                subtitle="Past their due date"
                icon={AlertCircle}
                color="#E97979"
                background="#FFF0F0"
                progress={tasks.length ? overdueCount / tasks.length * 100 : 0}
              />

            </section>

            <section className="task-section">

              <div className="task-section-heading">
                <div>
                  <h2>
                    <ListTodo size={21} />
                    {activeItem === 'Overview' ? 'Recent Tasks' : activeItem}
                  </h2>
                  <p>Manage and track your daily activities.</p>
                </div>

                <span className="task-count">
                  {filteredTasks.length} tasks
                </span>
              </div>

              <div className="task-filter-bar">

                <div className="task-filter-search">
                  <Search size={17} />
                  <input
                    type="search"
                    placeholder="Find a task..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                  />
                </div>

                <select
                  value={activeItem}
                  onChange={e => setActiveItem(e.target.value)}
                  aria-label="Filter tasks"
                >
                  <option value="Overview">All Tasks</option>
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>

                <select
                  value={activePriority}
                  onChange={e => setActivePriority(e.target.value)}
                  aria-label="Filter by priority"
                >
                  <option value="All">All Priorities</option>
                  <option value="High">High Priority</option>
                  <option value="Medium">Medium Priority</option>
                  <option value="Low">Low Priority</option>
                </select>

                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value)}
                  aria-label="Sort tasks"
                >
                  <option value="dueDateAsc">Earliest Due Date</option>
                  <option value="dueDateDesc">Latest Due Date</option>
                  <option value="priority">High to Low Priority</option>
                </select>

                <button
                  type="button"
                  className="clear-filters-btn"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveItem('Overview');
                    setActivePriority('All');
                    setSortBy('dueDateAsc');
                  }}
                >
                  Clear Filters
                </button>

              </div>

              {filteredTasks.length > 0 ? (
                <div className="task-grid">
                  {filteredTasks.map(task => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onEdit={handleEditTask}
                      onDelete={handleDeleteTask}
                      onStatusChange={handleStatusChange}
                    />
                  ))}
                </div>
              ) : (
                <div className="empty-tasks">
                  <div className="empty-icon">
                    <ListTodo size={30} />
                  </div>
                  <h3>No tasks found</h3>
                  <p>Try another search or create a new task.</p>
                  <button onClick={() => handleNavigate('Create Task')}>
                    <Plus size={16} />
                    Create your first task
                  </button>
                </div>
              )}

                     </section>

          </section>
        )}

        <footer className="dashboard-footer">
          <span>© 2026 TaskFlow. Stay focused, stay productive.</span>
          <span>Made with purpose ✦</span>
        </footer>

      </main>

      {showForm && (
        <TaskForm
          task={editingTask}
          onSave={handleSaveTask}
          onClose={() => {
            setShowForm(false);
            setEditingTask(null);
          }}
        />
      )}

    </div>
  );
};

export default Dashboard;
