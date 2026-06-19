import React from 'react';

export default function TaskCard({ task, onComplete, onDelete }) {
  const canComplete = task.status !== 'Completed';
  const date = new Date(task.createdAt).toLocaleDateString();

  return (
    <article className="task-card">
      <div className="task-card-header">
        <h3>{task.title}</h3>
        <span className={`status-badge status-${task.status.toLowerCase().replace(' ', '-')}`}>
          {task.status}
        </span>
      </div>
      <p>{task.description}</p>
      <div className="task-card-footer">
        <span>{date}</span>
        <div className="task-actions">
          {canComplete && (
            <button className="btn btn-complete" onClick={() => onComplete(task.id)}>
              Complete
            </button>
          )}
          <button className="btn btn-delete" onClick={() => onDelete(task.id)}>
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}
