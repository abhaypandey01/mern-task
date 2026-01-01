import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";
import ReviewCard from "../components/ReviewCard";

export default function CompanyDetail() {
    const { id } = useParams();
    const [company, setCompany] = useState(null);
    const [reviewsData, setReviewsData] = useState(null);

    const fetchReviews = () => {
        API.get(`/reviews/${id}`).then((res) => setReviewsData(res.data));
    };

    useEffect(() => {
        API.get(`/companies/${id}`).then((res) => setCompany(res.data));
        fetchReviews();
    }, [id]);

    if (!company || !reviewsData) return <p className="p-6">Loading...</p>;

    return (
        <div className="p-6 space-y-6">
            <div className="bg-white p-6 rounded shadow">
                <h2 className="text-2xl font-bold">{company.name}</h2>
                <p className="text-gray-600">{company.location}</p>
                <p className="mt-2">{company.description}</p>

                <div className="mt-4 text-lg">
                    {reviewsData.avgRating} / 5 ({reviewsData.totalReviews} reviews)
                </div>
            </div>

            <AddReview companyId={id} onSuccess={fetchReviews} />

            <div className="space-y-4">
                {reviewsData.reviews.map((review) => (
                    <ReviewCard key={review._id} review={review} onLike={fetchReviews} />
                ))}
            </div>
        </div>
    );
}
