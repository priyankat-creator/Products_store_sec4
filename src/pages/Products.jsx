import { Link } from "react-router-dom";

function Products() {
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 50000,
    },

    {
      id: 2,
      name: "Headphones",
      price: 2000,
    },

    {
      id: 3,
      name: "Keyboard",
      price: 1500,
    },
  ];

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">
        Products
      </h1>

      <div className="grid grid-cols-3 gap-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="border p-4 rounded shadow"
          >
            <h2 className="text-xl font-semibold">
              {product.name}
            </h2>

            <p className="my-2">
              ₹{product.price}
            </p>

            <Link
              to={`/products/${product.id}`}
              className="bg-blue-500 text-white px-3 py-1 rounded"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;