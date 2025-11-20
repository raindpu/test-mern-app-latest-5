import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import TodoItem from './components/TodoItem';
import TodoForm from './components/TodoForm';
import FilterBar from './components/FilterBar';

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const response = await axios.get('/api/todos');
      setTodos(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching todos:', error);
      setLoading(false);
    }
  };

  const addTodo = async (text, priority) => {
    try {
      const response = await axios.post('/api/todos', { text, priority });
      setTodos([response.data, ...todos]);
    } catch (error) {
      console.error('Error adding todo:', error);
    }
  };

  const toggleTodo = async (id) => {
    const todo = todos.find(t => t._id === id);
    try {
      const response = await axios.patch(`/api/todos/${id}`, {
        completed: !todo.completed
      });
      setTodos(todos.map(t => t._id === id ? response.data : t));
    } catch (error) {
      console.error('Error toggling todo:', error);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`/api/todos/${id}`);
      setTodos(todos.filter(t => t._id !== id));
    } catch (error) {
      console.error('Error deleting todo:', error);
    }
  };

  const updateTodo = async (id, text, priority) => {
    try {
      const response = await axios.patch(`/api/todos/${id}`, { text, priority });
      setTodos(todos.map(t => t._id === id ? response.data : t));
    } catch (error) {
      console.error('Error updating todo:', error);
    }
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const stats = {
    total: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length
  };

  return (
    <div className="App">
      <div className="container">
        <header className="header">
          <h1 className="title">✨ Interactive Todo App</h1>
          <div className="stats">
            <span className="stat">Total: {stats.total}</span>
            <span className="stat active">Active: {stats.active}</span>
            <span className="stat completed">Done: {stats.completed}</span>
          </div>
        </header>

        <TodoForm onAdd={addTodo} />
        <FilterBar filter={filter} setFilter={setFilter} />

        <div className="todo-list">
          {loading ? (
            <div className="loading">Loading todos...</div>
          ) : filteredTodos.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">📝</span>
              <p>No todos found. Add one to get started!</p>
            </div>
          ) : (
            filteredTodos.map(todo => (
              <TodoItem
                key={todo._id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onUpdate={updateTodo}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;