import { useState } from 'react';

export default function UserSearch() {
  const [searchTerm, setSearchTerm] = useState("");
  
  const users = [
    { id: 1, name: "Sarah Connor", email: "sarah@skynet.com" },
    { id: 2, name: "John Doe", email: "john@example.com" },
    { id: 3, name: "Jane Smith", email: "jane@example.com" }
  ];

  // Convert both strings to lowercase so search is case-insensitive
  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">User Search</h2>
      <input 
        type="text"
        placeholder="Search users by name..."
        className="w-full p-3 border rounded mb-6 shadow-sm focus:ring-2 focus:ring-purple-500 outline-none"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <div className="bg-white shadow rounded overflow-hidden">
        {filteredUsers.length > 0 ? (
          filteredUsers.map(user => (
            <div key={user.id} className="p-4 border-b last:border-0 hover:bg-gray-50">
              <h3 className="font-semibold">{user.name}</h3>
              <p className="text-gray-500">{user.email}</p>
            </div>
          ))
        ) : (
          <p className="p-4 text-gray-500">No users found.</p>
        )}
      </div>
    </div>
  );
}