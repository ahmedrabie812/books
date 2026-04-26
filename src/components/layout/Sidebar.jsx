// This component is responsible for showing category filters in the left sidebar.
// It also includes navigation to the Testing Page at the bottom.

function Sidebar({ categories, selectedCategory, onSelectCategory, activePage, onSelectPage }) {
  return (
    <aside className="sidebar">
      <h2 className="sidebar-title">Categories</h2>

      <button
        type="button"
        className={selectedCategory === "All Books" ? "sidebar-button active" : "sidebar-button"}
        onClick={() => {
          onSelectPage("library");
          onSelectCategory("All Books");
        }}
      >
        All Books
      </button>

      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={selectedCategory === category ? "sidebar-button active" : "sidebar-button"}
          onClick={() => {
            onSelectPage("library");
            onSelectCategory(category);
          }}
        >
          {category}
        </button>
      ))}

      <div className="sidebar-footer">
        <button
          type="button"
          className={activePage === "testing" ? "sidebar-button active" : "sidebar-button"}
          onClick={() => onSelectPage("testing")}
        >
          Testing Page
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
