import Review from "../models/Review.js";


export const addReview = async (req, res) => {
    try {
        const review = await Review.create(req.body);
        res.status(201).json(review);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};


export const getReviewsByCompany = async (req, res) => {
    try {
        const { sort } = req.query;

        let sortOption = { createdAt: -1 };
        if (sort === "rating") {
            sortOption = { rating: -1 };
        }

        const reviews = await Review.find({
            companyId: req.params.companyId
        }).sort(sortOption);

        const avgRating =
            reviews.length > 0
                ? (
                    reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
                ).toFixed(1)
                : 0;

        res.json({
            avgRating,
            totalReviews: reviews.length,
            reviews
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


export const likeReview = async (req, res) => {
    try {
        const review = await Review.findByIdAndUpdate(
            req.params.id,
            { $inc: { likes: 1 } },
            { new: true }
        );

        res.json(review);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
