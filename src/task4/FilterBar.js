function FilterBar({
  search,
  setSearch,
  category,
  setCategory,
  sortBy,
  setSortBy,
  categories,
}) {
  return (
    <div className="t4-filter-bar">
      {/* Search */}
      <div className="t4-filter-group t4-search-group">
        <label htmlFor="t4-search">Search</label>

        <input
          id="t4-search"
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      {/* Category */}
      <div className="t4-filter-group">
        <label htmlFor="t4-category">Category</label>

        <select
          id="t4-category"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="all">All categories</option>

          {categories.map((item) => (
            <option value={item} key={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {/* Sort */}
      <div className="t4-filter-group">
        <label htmlFor="t4-sort">Sort by</label>

        <select
          id="t4-sort"
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value)}
        >
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
          <option value="rating-desc">Rating: High → Low</option>
          <option value="name-asc">Name: A → Z</option>
        </select>
      </div>
    </div>
  );
}

export default FilterBar;