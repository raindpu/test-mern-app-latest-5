import React, { useState } from 'react';
import './TodoItem.css';

function TodoItem({ todo, onToggle, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [editPriority, setEditPriority] = useState(todo.priority);

  const handleUpdate = () => {
    if (editText.trim()) {
      onUpdate(todo._id, editText, editPriority);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setEditPriority(todo.priority);
    setIsEditing(false);
  };

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''} priority-${todo.priority}`}>
      <div className="todo-checkbox">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo._id)}
          id={`todo-${todo._id}`}
        />
        <label htmlFor={`todo-${todo._id}`}></label>
      </div>

      {isEditing ? (
        <div className="todo-edit">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="edit-input"
            autoFocus
          />
          <select
            value={editPriority}
            onChange={(e) => setEditPriority(e.target.value)}
            className="edit-priority"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <div className="edit-actions">
            <button onClick={handleUpdate} className="btn-save">✓</button>
            <button onClick={handleCancel} className="btn-cancel">✗</button>
          </div>
        </div>
      ) : (
        <>
          <div className="todo-content">
            <span className="todo-text">{todo.text}</span>
            <span className={`priority-badge ${todo.priority}`}>{todo.priority}</span>
          </div>
          <div className="todo-actions">
            <button onClick={() => setIsEditing(true)} className="btn-edit">✏️</button>
            <button onClick={() => onDelete(todo._id)} className="btn-delete">🗑️</button>
          </div>
        </>
      )}
    </div>
  );
}

export default TodoItem;