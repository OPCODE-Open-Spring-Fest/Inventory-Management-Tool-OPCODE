import { useEffect, useState } from "react";
import api from "../services/api";
import { useParams, useNavigate } from "react-router-dom";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState("");

  useEffect(() => {
    if (!id) return;
    api
      .get("/products")
      .then((res) => {
        const item = (res.data || []).find((x) => String(x.id) === String(id));
        setProduct(item);
      })
      .catch(() => {});
  }, [id]);

  function submitQty(e) {
    e.preventDefault();
    const q = parseInt(quantity, 10);
    if (Number.isNaN(q)) return;
    api
      .put(`/products/${id}/quantity`, { quantity: q })
      .then((res) => setProduct(res.data))
      .catch(() => {});
  }

  if (!product) return <div className="p-4">Loading...</div>;

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <button
        onClick={() => navigate("/products")}
        className="mb-4 text-blue-600"
      >
        ← Back
      </button>
      <h2 className="text-2xl font-semibold">{product.name}</h2>
      <p className="text-sm text-gray-600">SKU: {product.sku}</p>
      <p className="mt-2">{product.description}</p>
      <div className="mt-4">
        <strong>Quantity: </strong>
        {product.quantity}
      </div>

      <form onSubmit={submitQty} className="mt-4">
        <label className="block text-sm">Update Quantity</label>
        <div className="flex gap-2 mt-2">
          <input
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="border p-2 rounded"
          />
          <button className="px-3 py-1 bg-blue-600 text-white rounded">
            Update
          </button>
        </div>
      </form>
    </div>
  );
}
