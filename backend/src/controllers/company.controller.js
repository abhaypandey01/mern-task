import Company from "../models/Company.js";
import Review from "../models/Review.js";


export const createCompany = async (req, res) => {
    try {
        const company = await Company.create(req.body);
        res.status(201).json(company);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};


export const getCompanies = async (req, res) => {
    try {
        const { search, city, sort } = req.query;

        let query = {};

        if (search) {
            query.name = { $regex: search, $options: "i" };
        }

        if (city) {
            query.city = city;
        }

        let companies = await Company.find(query).sort(
            sort === "name" ? { name: 1 } : {}
        );

        //rating and reviews
        const result = await Promise.all(
            companies.map(async (company) => {
                const reviews = await Review.find({ companyId: company._id });

                const avgRating =
                    reviews.length > 0
                        ? (
                            reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
                        ).toFixed(1)
                        : 0;

                return {
                    ...company.toObject(),
                    avgRating,
                    reviewCount: reviews.length
                };
            })
        );

        res.json(result);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


export const getCompanyById = async (req, res) => {
    try {
        const company = await Company.findById(req.params.id);
        if (!company) {
            return res.status(404).json({ message: "Company not found" });
        }
        res.json(company);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
