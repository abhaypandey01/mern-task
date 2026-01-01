import { Link } from "react-router-dom";

export default function CompanyCard({ company }) {
    return (
        <div className="bg-white p-4 rounded shadow flex justify-between">
            <div className="flex gap-4">
                <div className="w-16 h-16 bg-gray-200 rounded flex items-center justify-center">
                    LOGO
                </div>

                <div>
                    <h3 className="font-semibold text-lg">{company.name}</h3>
                    <p className="text-sm text-gray-500">{company.location}</p>
                    <p className="text-sm">
                        {company.avgRating} ({company.reviewCount} reviews)
                    </p>
                </div>
            </div>

            <Link
                to={`/company/${company._id}`}
                className="bg-black text-white px-4 py-2 rounded"
            >
                Detail Review
            </Link>
        </div>
    );
}
