export default function ProductFilter() {
  const products = [
    { id: 1, name: "Laptop", price: 1200, category: "Electronics" },
    { id: 2, name: "Mouse", price: 25, category: "Accessories" },
    { id: 3, name: "Desk Chair", price: 150, category: "Furniture" },
    { id: 4, name: "Gaming PC", price: 2500, category: "Electronics" }
  ];

  // Filter products where price is > 1000
  const expensiveProducts = products.filter(product => product.price > 1000);

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Premium Products (&gt;$1000)</h2>
      <div className="space-y-3">
        {expensiveProducts.map((product) => (
          <div key={product.id} className="bg-white p-4 rounded shadow flex justify-between items-center border border-green-200">
            <div>
              <h3 className="font-bold">{product.name}</h3>
              <span className="text-sm bg-gray-100 px-2 py-1 rounded text-gray-600">{product.category}</span>
            </div>
            <span className="text-green-600 font-bold text-xl">${product.price}</span>
          </div>
        ))}
      </div>
    </div>
  );
}