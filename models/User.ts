import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  bio?: string;
  githubHandle?: string;
  leetcodeHandle?: string;
  webhookUrl?: string;
}

const UserSchema: Schema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  bio: { type: String },
  githubHandle: { type: String },
  leetcodeHandle: { type: String },
  webhookUrl: { type: String }
});

export default mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
