import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function AddCompany() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        location: "",
        city: "",
        foundedOn: "",
        description: ""
    });

    const submitCompany = async (e) => {
        e.preventDefault();

        try {
            await API.post("/companies", {
                ...form,
                foundedOn: new Date(form.foundedOn) // ✅ critical fix
            });

            navigate("/");
        } catch (err) {
            console.error("Create company failed:", err.response?.data || err.message);
            alert("Failed to create company. Check console.");
        }
    };

    return (
        <div className="p-6 max-w-xl mx-auto">
            <form
                onSubmit={submitCompany}
                className="bg-white p-6 rounded shadow space-y-4"
            >
                <h2 className="text-xl font-bold">Add Company</h2>

                <input
                    placeholder="Company Name"
                    className="border p-2 w-full"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                />

                <input
                    placeholder="Location"
                    className="border p-2 w-full"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    required
                />

                <input
                    placeholder="City"
                    className="border p-2 w-full"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    required
                />

                <input
                    type="date"
                    className="border p-2 w-full"
                    value={form.foundedOn}
                    onChange={(e) => setForm({ ...form, foundedOn: e.target.value })}
                    required
                />

                <textarea
                    placeholder="Description (optional)"
                    className="border p-2 w-full"
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                />

                <button
                    type="submit"
                    className="bg-black text-white px-4 py-2 rounded w-full"
                >
                    Create Company
                </button>
            </form>
        </div>
    );
}
