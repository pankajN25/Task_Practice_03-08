function BoardFilters({
    search,
    setSearch,
    priorityFilter,
    setPriorityFilter,
}) {
    return (
        <section className="t5-filters">
            {/* Search */}
            <div className="t5-filter-group">
                <label htmlFor="t5-search">
                    Search
                </label>

                <input
                    id="t5-search"
                    type="text"
                    value={search}
                    onChange={(event) =>
                        setSearch(event.target.value)
                    }
                    placeholder="Search title or description..."
                />
            </div>

            {/* Priority filter */}
            <div className="t5-filter-group">
                <label htmlFor="t5-priority-filter">
                    Priority filter
                </label>

                <select
                    id="t5-priority-filter"
                    value={priorityFilter}
                    onChange={(event) =>
                        setPriorityFilter(event.target.value)
                    }
                >
                    <option value="all">All</option>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select>
            </div>
        </section>
    );
}

export default BoardFilters;