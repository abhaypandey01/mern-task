import API from "../services/api";

export default function ReviewCard({ review, onLike }) {
    const likeReview = async () => {
        await API.patch(`/reviews/${review._id}/like`);
        onLike();
    };

    return (
        <div className="bg-white p-4 rounded shadow">
            <div className="flex justify-between">
                <div>
                    <h4 className="font-semibold">{review.subject}</h4>
                    <p className="text-sm text-gray-500">by {review.fullName}</p>
                </div>
                <div>{review.rating}</div>
            </div>

            <p className="mt-2">{review.reviewText}</p>

            <button
                onClick={likeReview}
                className="mt-3 text-sm text-purple-600"
            >
                Like ({review.likes})
            </button>
        </div>
    );
}
