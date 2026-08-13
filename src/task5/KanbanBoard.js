import KanbanColumn from './KanbanColumn';

const columns = [
    {
        status: 'todo',
        title: 'Todo',
    },
    {
        status: 'in-progress',
        title: 'In Progress',
    },
    {
        status: 'done',
        title: 'Done',
    },
];

function KanbanBoard({
    tasks,
    search,
    priorityFilter,
    onEdit,
    onDelete,
    onMove,
}) {
    const searchText = search.trim().toLowerCase();

    const visibleTasks = tasks.filter((task) => {
        const matchesSearch =
            task.title.toLowerCase().includes(searchText) ||
            task.description.toLowerCase().includes(searchText);

        const matchesPriority =
            priorityFilter === 'all' ||
            task.priority === priorityFilter;

        return matchesSearch && matchesPriority;
    });

    return (
        <section className="t5-board">
            {columns.map((column) => {
                const columnTasks = visibleTasks.filter(
                    (task) => task.status === column.status
                );

                return (
                    <KanbanColumn
                        key={column.status}
                        title={column.title}
                        status={column.status}
                        tasks={columnTasks}
                        onEdit={onEdit}
                        onDelete={onDelete}
                        onMove={onMove}
                    />
                );
            })}
        </section>
    );
}

export default KanbanBoard;