import { model, Schema } from 'mongoose';

const userSchema = new Schema(
  {
    username: { type: String, trim: true, unique: true, required: true },
    email: { type: String, unique: true, required: true, trim: true },
    password: { type: String, required: true },
    isAdmin: { type: Boolean, default: false },
    cart: [{ type: Schema.Types.ObjectId, ref: 'Product' }],
    avatarUrl: { type: String },
    avatarImg: { type: String, default: 'https://res.cloudinary.com/tbjnkwtf/image/upload/v1795463969/baseavatar.png' },
  },
  { timestamps: true }
);

userSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

export const User = model('User', userSchema);