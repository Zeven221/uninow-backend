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
        }
    },
    {
        timestamps: true
    }
);


export const Product = model("Product", productSchema);