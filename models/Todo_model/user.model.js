import mongoose from 'mongoose';
const username = new mongoose.schema(
  {
    username: {
      type: string,
      required: true,
      unique: true,
      lowercase: true,
    },
    email: {
      type: string,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: string,
      required: true,
    },
  },
  { timestamps: true }
);

export const User = mongoose.model('User', username);
