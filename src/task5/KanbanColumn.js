import TaskCard from './TaskCard';

function KanbanColumn({
    title,
    status,
    tasks,
    onEdit,
    onDelete,
    onMove,
}) {
    return (
        <div className={`t5-column t5-column-${status}`}>
            <div className="t5-column-header">
                <h2>{title}</h2>

                <span className="t5-column-count">
                    {tasks.length}
                </span>
            </div>

            <div className="t5-column-body">
                {tasks.length === 0 ? (
                    <p className="t5-empty-column">
                        No tasks
                    </p>
                ) : (
                    tasks.map((task) => (
                        <TaskCard
                            key={task.id}
                            task={task}
                            onEdit={onEdit}
                            onDelete={onDelete}
                            onMove={onMove}
                        />
                    ))
                )}
            </div>
        </div>
    );
}

export default KanbanColumn;