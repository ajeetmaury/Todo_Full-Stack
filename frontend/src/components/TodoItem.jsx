function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const handleEdit = () => {
    const newTitle = prompt("Edit your task:", todo.title);

    if (newTitle && newTitle.trim()) {
      onEdit(todo.id, newTitle.trim());
    }
  };

  return (
    <div className="todo-item">
      <span
        className={todo.completed ? "completed" : ""}
        onClick={() => onToggle(todo.id, !todo.completed)}
      >
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id, !todo.completed)}
        />

        {todo.title}
      </span>

      <div className="actions">
        <button onClick={handleEdit}>Edit</button>
        <button onClick={() => onDelete(todo.id)}>Delete</button>
      </div>
    </div>
  );
}

export default TodoItem;