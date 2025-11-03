import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/products")
      .then((res) => {
        const data = res?.data;
        if (Array.isArray(data)) {
          setProducts(data);
        } else if (data && Array.isArray(data.content)) {
          // handle paged responses
          setProducts(data.content);
        } else {
          console.warn("Unexpected /products response shape:", data);
          setProducts([]);
        }
      })
      .catch((err) => {
        console.error("Failed to fetch products", err);
        setProducts([]);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="p-4">Loading...</div>;

  if (!Array.isArray(products)) {
    return (
      <div className="p-4 text-red-600">
        Unable to load products (unexpected response)
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-semibold">Products</h2>
        <Link
          to="/products/new"
          className="px-3 py-1 bg-blue-600 text-white rounded"
        >
          Add product
        </Link>
      </div>
      <table className="w-full table-auto border-collapse">
        <thead>
          <tr className="text-left">
            <th className="pb-2">Name</th>
            <th className="pb-2">Quantity</th>
            <th className="pb-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id} className="border-t">
              <td className="py-2">{p.name}</td>
              <td className="py-2">{p.quantity}</td>
              <td className="py-2">
                <Link to={`/products/${p.id}`} className="text-blue-600 mr-3">
                  View
                </Link>
                <Link to={`/products/${p.id}/edit`} className="text-green-600">
                  Edit
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
