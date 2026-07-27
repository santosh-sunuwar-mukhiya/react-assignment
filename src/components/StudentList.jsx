export default function StudentList() {
  const students = [
    { id: 1, name: "Alice Johnson", age: 20 },
    { id: 2, name: "Bob Smith", age: 22 },
    { id: 3, name: "Charlie Brown", age: 19 }
  ];

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Student Directory</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {students.map((student) => (
          <div key={student.id} className="bg-white p-4 rounded shadow border border-gray-200">
            <h3 className="font-bold text-lg">{student.name}</h3>
            <p className="text-gray-600">Age: {student.age}</p>
            <p className="text-xs text-gray-400 mt-2">ID: {student.id}</p>
          </div>
        ))}
      </div>
    </div>
  );
}