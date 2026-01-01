import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
    companyId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Company",
        required: true
    },
    fullName: String,
    subject: String,
    reviewText: String,
    rating: { 
        type: Number, 
        required: true, min: 1, max: 5 
    },
    likes: { 
        type: Number, default: 0 
    }
}, { timestamps: true });

export default mongoose.model("Review", reviewSchema);
