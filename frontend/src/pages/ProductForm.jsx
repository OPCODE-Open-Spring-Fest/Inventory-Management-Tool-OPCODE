import { useState, useEffect } from "react";
import api from "../services/api";
import { useNavigate, useParams } from "react-router-dom";

export default function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    type: "",
    sku: "",
    image_url: "",
    description: "",
    quantity: 0,
    price: 0,
  });

  useEffect(() => {
    if (id) {
      api
        .get(`/products`) // backend returns list; we'll fetch and find by id
        .then((res) => {
          const item = (res.data || []).find(
            (x) => String(x.id) === String(id)
          );
          if (item) setForm(item);
        })
        .catch(() => {});
    }
  }, [id]);

  function updateField(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function submit(e) {
    e.preventDefault();
    const payload = { ...form };
    if (id) {
      // backend has no update endpoint other than quantity; for now we won't support full update
      navigate("/products");
    } else {
      api
        .post("/products", payload)
        .then(() => navigate("/products"))
        .catch(() => {});
    }
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">
        {id ? "Edit" : "Add"} Product
      </h2>
      <form onSubmit={submit} className="space-y-3">
        <div>
          <label className="block text-sm">Name</label>
          <input
            name="name"
            value={form.name}
            onChange={updateField}
            className="w-full border rounded p-2"
          />
        </div>
        <div>
          <label className="block text-sm">Quantity</label>
          <input
            name="quantity"
            type="number"
            value={form.quantity}
            onChange={updateField}
            className="w-full border rounded p-2"
          />
        </div>
        <div>
          <label className="block text-sm">Price</label>
          <input
            name="price"
            type="number"
            value={form.price}
            onChange={updateField}
            className="w-full border rounded p-2"
          />
        </div>
        <div className="pt-2">
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
