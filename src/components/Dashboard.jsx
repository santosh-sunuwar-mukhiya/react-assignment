import { Link } from 'react-router-dom';

function Dashboard() {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">React Problem Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link to="/students" className="p-6 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition">
          <h2 className="text-xl font-semibold">1. Student List</h2>
          <p className="text-sm mt-2">Map() rendering with cards</p>
        </Link>
        <Link to="/products" className="p-6 bg-green-500 text-white rounded-lg shadow hover:bg-green-600 transition">
          <h2 className="text-xl font-semibold">2. Product Filter</h2>
          <p className="text-sm mt-2">Filter() items over $1000</p>
        </Link>
        <Link to="/search" className="p-6 bg-purple-500 text-white rounded-lg shadow hover:bg-purple-600 transition">
          <h2 className="text-xl font-semibold">3. User Search</h2>
          <p className="text-sm mt-2">Live text search filtering</p>
        </Link>
        <Link to="/todos" className="p-6 bg-orange-500 text-white rounded-lg shadow hover:bg-orange-600 transition">
          <h2 className="text-xl font-semibold">4. Todo List</h2>
          <p className="text-sm mt-2">useEffect & LocalStorage</p>
        </Link>
      </div>
    </div>
  );
}

export default Dashboard;