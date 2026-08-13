function TaskCard({
    task,
    onEdit,
    onDelete,
    onMove,
}) {
    const isTodo = task.status === 'todo';
    const isDone = task.status === 'done';

    return (
        <article className="t5-task-card">
            <div className="t5-task-card-header">
                <h3>{task.title}</h3>

                <span
                    className={`t5-priority t5-priority-${task.priority.toLowerCase()}`}
                >
                    {task.priority}
                </span>
            </div>

            <p className="t5-task-description">
                {task.description || 'No description'}
            </p>

            <p className="t5-task-due">
                <strong>Due:</strong> {task.dueDate}
            </p>

            <p className="t5-task-status">
                <strong>Status:</strong>{' '}
                {task.status === 'todo'
                    ? 'Todo'
                    : task.status === 'in-progress'
                        ? 'In Progress'
                        : 'Done'}
            </p>

            <div className="t5-task-actions">
                <button
                    type="button"
                    className="t5-action-button"
                    onClick={() =>
                        onMove(task.id, 'left')
                    }
                    disabled={isTodo}
                >
                    ←
                </button>

                <button
                    type="button"
                    className="t5-action-button"
                    onClick={() =>
                        onMove(task.id, 'right')
                    }
                    disabled={isDone}
                >
                    →
                </button>

                <button
                    type="button"
                    className="t5-edit-button"
                    onClick={() => onEdit(task)}
                >
                    Edit
                </button>

                <button
                    type="button"
                    className="t5-delete-button"
                    onClick={() =>
                        onDelete(task.id)
                    }
                >
                    Delete
                </button>
            </div>
        </article>
    );
}

export default TaskCard;