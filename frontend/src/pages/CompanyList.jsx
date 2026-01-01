import { useEffect, useState } from "react";
import API from "../services/api";
import CompanyCard from "../components/CompanyCard";

export default function CompanyList() {
    const [companies, setCompanies] = useState([]);

    useEffect(() => {
        API.get("/companies").then((res) => setCompanies(res.data));
    }, []);

    return (
        <div className="p-6 space-y-4 bg-gray-100 min-h-screen">
            {companies.map((c) => (
                <CompanyCard key={c._id} company={c} />
            ))}
        </div>
    );
}
