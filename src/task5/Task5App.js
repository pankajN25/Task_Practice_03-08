import { useState } from 'react';
import './task5.css';

import TaskForm from './TaskForm';
import BoardFilters from './BoardFilters';
import KanbanBoard from './KanbanBoard';

const EMPTY_FORM = {
  title: '',
  description: '',
  priority: '',
  dueDate: '',
};

function Task5App() {
  // ============================================================
  // MAIN STATE
  // ============================================================

  const [tasks, setTasks] = useState([]);

  const [form, setForm] = useState(EMPTY_FORM);

  const [errors, setErrors] = useState({});

  const [search, setSearch] = useState('');

  const [priorityFilter, setPriorityFilter] =
    useState('all');

  const [editingTaskId, setEditingTaskId] =
    useState(null);

  // ============================================================
  // VALIDATION
  // ============================================================

  const validate = () => {
    const newErrors = {};

    // Title validation
    if (!form.title.trim()) {
      newErrors.title = 'Title is required.';
    } else if (form.title.trim().length < 3) {
      newErrors.title =
        'Title must be at least 3 characters.';
    }

    // Description validation
    if (form.description.length > 150) {
      newErrors.description =
        'Description cannot exceed 150 characters.';
    }

    // Priority validation
    if (!form.priority) {
      newErrors.priority =
        'Priority is required.';
    }

    // Due date validation
    if (!form.dueDate) {
      newErrors.dueDate =
        'Due date is required.';
    } else {
      const today = new Date();

      const year = today.getFullYear();

      const month = String(
        today.getMonth() + 1
      ).padStart(2, '0');

      const day = String(
        today.getDate()
      ).padStart(2, '0');

      const todayString =
        `${year}-${month}-${day}`;

      if (form.dueDate < todayString) {
        newErrors.dueDate =
          'Due date cannot be before today.';
      }
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // ============================================================
  // ADD / UPDATE TASK
  // ============================================================

  const handleSubmit = () => {
    const isValid = validate();

    if (!isValid) {
      return;
    }

    // EDIT EXISTING TASK
    if (editingTaskId !== null) {
      setTasks((currentTasks) =>
        currentTasks.map((task) =>
          task.id === editingTaskId
            ? {
              ...task,
              title: form.title.trim(),
              description: form.description,
              priority: form.priority,
              dueDate: form.dueDate,
            }
            : task
        )
      );

      setEditingTaskId(null);
    }

    // ADD NEW TASK
    else {
      const newTask = {
        id: Date.now(),
        title: form.title.trim(),
        description: form.description,
        priority: form.priority,
        dueDate: form.dueDate,
        status: 'todo',
      };

      setTasks((currentTasks) => [
        ...currentTasks,
        newTask,
      ]);
    }

    // Clear form after successful submit
    setForm(EMPTY_FORM);
    setErrors({});
  };

  // ============================================================
  // EDIT
  // ============================================================

  const handleEdit = (task) => {
    setForm({
      title: task.title,
      description: task.description,
      priority: task.priority,
      dueDate: task.dueDate,
    });

    setEditingTaskId(task.id);

    setErrors({});
  };

  // ============================================================
  // CANCEL EDIT
  // ============================================================

  const handleCancelEdit = () => {
    setEditingTaskId(null);

    setForm(EMPTY_FORM);

    setErrors({});
  };

  // ============================================================
  // DELETE
  // ============================================================

  const handleDelete = (taskId) => {
    setTasks((currentTasks) =>
      currentTasks.filter(
        (task) => task.id !== taskId
      )
    );

    // If deleting the task currently being edited
    if (editingTaskId === taskId) {
      setEditingTaskId(null);

      setForm(EMPTY_FORM);

      setErrors({});
    }
  };

  // ============================================================
  // MOVE TASK
  // ============================================================

  const handleMove = (taskId, direction) => {
    const statuses = [
      'todo',
      'in-progress',
      'done',
    ];

    setTasks((currentTasks) =>
      currentTasks.map((task) => {
        // Keep other tasks unchanged
        if (task.id !== taskId) {
          return task;
        }

        const currentIndex =
          statuses.indexOf(task.status);

        const newIndex =
          direction === 'right'
            ? currentIndex + 1
            : currentIndex - 1;

        // Cannot move beyond first/last column
        if (
          newIndex < 0 ||
          newIndex >= statuses.length
        ) {
          return task;
        }

        // Create new object instead of mutating state
        return {
          ...task,
          status: statuses[newIndex],
        };
      })
    );
  };

  // ============================================================
  // UI
  // ============================================================

  return (
    <div className="t5-container">
      <header className="t5-header">
        <h1 className="t5-title">
          Kanban Task Board
        </h1>

        <p className="t5-subtitle">
          Manage your tasks from Todo to Done.
        </p>
      </header>

      <TaskForm
        form={form}
        setForm={setForm}
        errors={errors}
        onSubmit={handleSubmit}
        isEditing={editingTaskId !== null}
        onCancelEdit={handleCancelEdit}
      />

      <BoardFilters
        search={search}
        setSearch={setSearch}
        priorityFilter={priorityFilter}
        setPriorityFilter={setPriorityFilter}
      />

      <KanbanBoard
        tasks={tasks}
        search={search}
        priorityFilter={priorityFilter}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onMove={handleMove}
      />
    </div>
  );
}

export default Task5App;