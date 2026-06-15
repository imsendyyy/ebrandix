import mongoose from "mongoose";

const BusinessSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true,
        },

        businessName: {
            type: String,
            required: true,
            trim: true,
        },

        phone: {
            type: String,
            required: true,
        },

        logo: {
            type: String,
            required: true,
        },

        category: {
            type: String,
            required: true,
        },

        address: {
            type: String,
        },

        isLocked: {
            type: Boolean,
            default: true,
        },

        plan: {
            type: String,
            default: "free" // free | pro | agency (future)
        }
    },
    { timestamps: true }
);

export default mongoose.models.Business ||
    mongoose.model("Business", BusinessSchema);