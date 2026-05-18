import React, { useState, useEffect } from 'react';
import { CheckCircle2, Circle, Trash2, Plus, ClipboardList, Tag } from 'lucide-react';

const CATEGORIES = ['All', 'Work', 'Personal', 'Shopping', 'Others'];

export default function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('smart_todos');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [input, setInput] = useState('');
  const [category, setCategory] = useState('Personal');
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    localStorage.setItem('smart_todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newTodo = {
      id: crypto.randomUUID(),
      text: input.trim(),
      category,
      completed: false,
      createdAt: new Date().toLocaleDateString()
    };

    setTodos([newTodo, ...todos]);
    setInput('');
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'All') return true;
    return todo.category === filter;
  });

  const completedCount = todos.filter(t => t.completed).length;
  const completionPercentage = todos.length ? Math.round((completedCount / todos.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ClipboardList className="h-6 w-6 text-indigo-600" />
            <h1 className="text-xl font-bold tracking-tight text-slate-900">TaskStudio</h1>
          </div>
          <span className="text-xs font-semibold bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-full border border-indigo-100">
            AI Generated Mini-App
          </span>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8">
        {/* Progress Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/80 mb-6">
          <div className="flex justify-between items-center mb-2">
            <div>
              <h2 className="font-semibold text-slate-900">Your Progress</h2>
              <p className="text-sm text-slate-500">
                {completedCount} of {todos.length} tasks completed
              </p>
            </div>
            <span className="text-2xl font-bold text-indigo-600">{completionPercentage}%</span>
          </div>
          <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
            <div 
              className="bg-indigo-600 h-full transition-all duration-500 ease-out"
              style={{ width: `${completionPercentage}%` }}
            />
          </div>
        </div>

        {/* Input Form */}
        <form onSubmit={addTodo} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200/80 mb-6 flex flex-col md:flex-row gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="What needs to be done?"
            className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
          />
          <div className="flex gap-2">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-600 font-medium"
            >
              {CATEGORIES.filter(c => c !== 'All').map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <button
              type="submit"
              className="flex-1 md:flex-initial bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-5 py-2.5 rounded-xl transition-colors flex items-center justify-center gap-1.5 text-sm shadow-sm shadow-indigo-600/10"
            >
              <Plus className="h-4 w-4" /> Add
            </button>
          </div>
        </form>

        {/* Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-4 mb-2 no-scrollbar">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all whitespace-nowrap ${
                filter === cat
                  ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                  : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Todo List */}
        <div className="space-y-2">
          {filteredTodos.length > 0 ? (
            filteredTodos.map(todo => (
              <div
                key={todo.id}
                className={`flex items-center justify-between p-4 bg-white rounded-xl border transition-all duration-200 group ${
                  todo.completed ? 'border-slate-150 bg-slate-50/50' : 'border-slate-200 hover:border-slate-300 shadow-sm shadow-slate-100/50'
                }`}
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <button
                    type="button"
                    onClick={() => toggleTodo(todo.id)}
                    className={`shrink-0 transition-colors ${todo.completed ? 'text-emerald-500' : 'text-slate-400 hover:text-indigo-500'}`}
                  >
                    {todo.completed ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
                  </button>
                  <div className="min-w-0 flex-1">
                    <p className={`text-sm font-medium transition-all wrap-break-word ${todo.completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                      {todo.text}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                        <Tag className="h-2.5 w-2.5" /> {todo.category}
                      </span>
                      <span className="text-[10px] text-slate-400">{todo.createdAt}</span>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => deleteTodo(todo.id)}
                  className="text-slate-400 hover:text-rose-500 p-1 rounded-lg hover:bg-rose-50 opacity-0 group-hover:opacity-100 md:transition-opacity focus:opacity-100"
                  aria-label="Delete todo"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          ) : (
            <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-200">
              <ClipboardList className="h-8 w-8 text-slate-300 mx-auto mb-2" />
              <p className="text-sm font-medium text-slate-500">No tasks found here</p>
              <p className="text-xs text-slate-400 mt-0.5">Enjoy your free time, or add a new task above!</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

