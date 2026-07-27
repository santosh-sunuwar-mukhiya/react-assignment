import { useState, useEffect } from 'react';

export default function TodoList() {
  // 1. Initialize state from localStorage (or fallback to defaults)
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('myTodos');
    if (savedTodos) {
      return JSON.parse(savedTodos);
    }
    // Default fallback if localStorage is empty
    return [
      { id: 1, title: "Learn React Hooks", isCompleted: true },
      { id: 2, title: "Master LocalStorage", isCompleted: false },
      { id: 3, title: "Build a full application", isCompleted: false }
    ];
  });

  const [showCompletedOnly, setShowCompletedOnly] = useState(false);

  // 2. Sync state to localStorage whenever 'todos' changes
  useEffect(() => {
    localStorage.setItem('myTodos', JSON.stringify(todos));
  }, [todos]); 

  // Toggle a todo's completion status (so we can test saving)
  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
    ));
  };

  // Determine which todos to show based on the filter button
  const displayTodos = showCompletedOnly 
    ? todos.filter(todo => todo.isCompleted) 
    : todos;

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Persistent Todo List</h2>
        <button 
          onClick={() => setShowCompletedOnly(!showCompletedOnly)}
          className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition"
        >
          {showCompletedOnly ? "Show All Todos" : "Show Completed Only"}
        </button>
      </div>

      <div className="space-y-2">
        {displayTodos.map((todo) => (
          <div 
            key={todo.id} 
            onClick={() => toggleTodo(todo.id)}
            className={`p-4 rounded shadow border cursor-pointer flex justify-between transition ${
              todo.isCompleted ? 'bg-green-50 border-green-200' : 'bg-white border-gray-200'
            }`}
          >
            <span className={todo.isCompleted ? 'line-through text-gray-500' : 'font-semibold'}>
              {todo.title}
            </span>
            <span>{todo.isCompleted ? '✅' : '⏳'}</span>
          </div>
        ))}
      </div>
      <p className="text-sm text-gray-500 mt-4">Click a task to toggle it. Refresh the page to see the data persist!</p>
    </div>
  );
}