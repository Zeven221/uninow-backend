import { Schema, model } from "mongoose";

const productSchema = Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            trim: true
        },
        tags: {
            type: [{
                type: Schema.Types.ObjectId,
                ref: "Tag"
            }],
            required: true,
            validate: {
                validator: (tags) => tags.length > 0,
                message: "At least one tag is required"
            }
        },
        price: {
            type: Number,
            required: true
        },
        quantity: {
            type: Number,
            min: 0,
            validate: {
                validator: Number.isInteger,
                message: "Quantity must be an integer"
            },
            default: 0
        },
        rating: {
            type: Number,
            required: false,
            default: 0
        },
        imageUrl: {
            type: String,
            default: 'https://res.cloudinary.com/tbjnkwtf/image/upload/v1797269019/Screenshot_From_2026-12-14_19-22-42.png'
        }
    },
    {
        timestamps: true
    }
);


export const Product = model("Product", productSchema);