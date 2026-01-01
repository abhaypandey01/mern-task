import { useState } from "react";
import API from "../services/api";

export default function AddReview({ companyId, onSuccess }) {
    const [form, setForm] = useState({
        fullName: "",
        subject: "",
        reviewText: "",
        rating: 5
    });

    const submitReview = async (e) => {
        e.preventDefault();
        await API.post("/reviews", { ...form, companyId });
        setForm({ fullName: "", subject: "", reviewText: "", rating: 5 });
        onSuccess();
    };

    return (
        <form
            onSubmit={submitReview}
            className="bg-white p-4 rounded shadow space-y-3"
        >
            <h3 className="font-semibold text-lg">Add Review</h3>

            <input
                placeholder="Full Name"
                className="border p-2 w-full"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                required
            />

            <input
                placeholder="Subject"
                className="border p-2 w-full"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                required
            />

            <textarea
                placeholder="Review"
                className="border p-2 w-full"
                value={form.reviewText}
                onChange={(e) => setForm({ ...form, reviewText: e.target.value })}
                required
            />

            <select
                className="border p-2 w-full"
                value={form.rating}
                onChange={(e) => setForm({ ...form, rating: e.target.value })}
            >
                {[1, 2, 3, 4, 5].map((r) => (
                    <option key={r} value={r}>{r}</option>
                ))}
            </select>

            <button className="bg-black text-white px-4 py-2 rounded">
                Submit Review
            </button>
        </form>
    );
}
