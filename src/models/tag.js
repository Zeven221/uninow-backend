import { Schema, model } from "mongoose";

const tagSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true
        }
    },
);

export const Tag = model("Tag", tagSchema);