function TaskForm({
    form,
    setForm,
    errors,
    onSubmit,
    isEditing,
    onCancelEdit,
}) {
    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm((currentForm) => ({
            ...currentForm,
            [name]: value,
        }));
    };

    return (
        <section className="t5-form-section">
            <h2>{isEditing ? 'Edit Task' : 'Add New Task'}</h2>

            {/* Title */}
            <div className="t5-form-group">
                <label htmlFor="t5-title">Task title</label>

                <input
                    id="t5-title"
                    name="title"
                    type="text"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Build login form"
                />

                {errors.title && (
                    <p className="t5-error">{errors.title}</p>
                )}
            </div>

            {/* Description */}
            <div className="t5-form-group">
                <label htmlFor="t5-description">
                    Description
                </label>

                <textarea
                    id="t5-description"
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    maxLength="150"
                    placeholder="Validate email/password"
                />

                <p className="t5-character-count">
                    {form.description.length}/150
                </p>

                {errors.description && (
                    <p className="t5-error">
                        {errors.description}
                    </p>
                )}
            </div>

            {/* Priority and Due Date */}
            <div className="t5-form-row">
                <div className="t5-form-group">
                    <label htmlFor="t5-priority">
                        Priority
                    </label>

                    <select
                        id="t5-priority"
                        name="priority"
                        value={form.priority}
                        onChange={handleChange}
                    >
                        <option value="">Select priority</option>
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                    </select>

                    {errors.priority && (
                        <p className="t5-error">
                            {errors.priority}
                        </p>
                    )}
                </div>

                <div className="t5-form-group">
                    <label htmlFor="t5-dueDate">
                        Due date
                    </label>

                    <input
                        id="t5-dueDate"
                        name="dueDate"
                        type="date"
                        value={form.dueDate}
                        onChange={handleChange}
                    />

                    {errors.dueDate && (
                        <p className="t5-error">
                            {errors.dueDate}
                        </p>
                    )}
                </div>
            </div>

            {/* Buttons */}
            <div className="t5-form-actions">
                <button
                    type="button"
                    className="t5-primary-button"
                    onClick={onSubmit}
                >
                    {isEditing ? 'Update Task' : 'Add Task'}
                </button>

                {isEditing && (
                    <button
                        type="button"
                        className="t5-secondary-button"
                        onClick={onCancelEdit}
                    >
                        Cancel
                    </button>
                )}
            </div>
        </section>
    );
}

export default TaskForm;