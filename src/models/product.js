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
        tag: {
            type: String,
            required: true,
            enum: []
        },
        price: {
            type: Number,
            required: true
        },
        rating: {
            type: Number,
            required: false,
            default: 0
        }
    },
    {
        timestamps: true
    }
);


export const Product = model("Product", productSchema);