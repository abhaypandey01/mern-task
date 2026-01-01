import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <div className="flex items-center justify-between px-6 py-4 shadow">
            <Link to="/" className="text-xl font-bold text-purple-600">
                Review&Rate
            </Link>

            <input
                type="text"
                placeholder="Search..."
                className="border px-4 py-2 rounded w-1/3"
            />

            <div className="flex gap-4">
                <Link to="/add-company" className="text-purple-600 font-medium">
                    + Add Company
                </Link>
            </div>
        </div>
    );
}
