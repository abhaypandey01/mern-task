import mongoose from "mongoose";

const companySchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true 
    },
    location: String,
    city: String,
    foundedOn: Date,
    logoUrl: String,
    description: String
}, { timestamps: true });

export default mongoose.model("Company", companySchema);
