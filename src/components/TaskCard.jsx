
import React from 'react';
import {
  CalendarDays,
  Pencil,
  Trash2,
  Check,
  Clock3
} from 'lucide-react';

const TaskCard = ({
  task,
  onEdit,
  onDelete,
  onStatusChange
}) => {

  const priority = task.priority?.toLowerCase() || 'medium';
  const status = task.status?.toLowerCase() || 'pending';
  const statusClass = status.replace(/\s+/g, '-');

  const formattedDate = task.dueDate
    ? new Date(`${task.dueDate}T00:00:00`).toLocaleDateString(
        'en-US',
        { month: 'short', day: 'numeric', year: 'numeric' }
      )
    : 'No due date';

  return (
    <article className="task-card animate-fade">

      <div className="task-card-top">
        <span className={`priority-badge ${priority}`}>
          {priority} priority
        </span>

        <div className="task-actions">
          <button
            onClick={() => onEdit(task)}
            aria-label="Edit task"
            title="Edit task"
          >
            <Pencil size={16} />
          </button>

          <button
            onClick={() => onDelete(task.id)}
            aria-label="Delete task"
            title="Delete task"
            className="delete-action"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <h3 className="task-card-title">{task.title}</h3>

      <p className="task-card-description">
        {task.description || 'No description provided.'}
      </p>

      <div className="task-card-footer">

        <div className="task-due-date">
          <CalendarDays size={15} />
          <span>{formattedDate}</span>
        </div>

        <span className={`task-status ${statusClass}`}>
          {status === 'completed' ? (
            <Check size={13} />
          ) : (
            <Clock3 size={13} />
          )}
          {status.replace('-', ' ')}
        </span>

      </div>

      {status !== 'completed' && (
        <button
          className="task-complete-btn"
          onClick={() => onStatusChange(task.id, 'Completed')}
        >
          <Check size={15} />
          Mark as completed
        </button>
      )}

    </article>
  );
};

export default TaskCard;
