import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import StudentList from './components/StudentList';
import ProductFilter from './components/ProductFilter';
import UserSearch from './components/UserSearch';
import TodoList from './components/TodoList';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow p-4 mb-8">
          <Link to="/" className="text-blue-600 font-bold hover:underline">← Back to Dashboard</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/students" element={<StudentList />} />
          <Route path="/products" element={<ProductFilter />} />
          <Route path="/search" element={<UserSearch />} />
          <Route path="/todos" element={<TodoList />} />
        </Routes>
      </div>
    </Router>
  );
}