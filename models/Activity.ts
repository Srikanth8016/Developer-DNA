import mongoose, { Schema, Document } from 'mongoose';

export interface IActivity extends Document {
  title: string;
  type: 'ui' | 'logic' | 'backend' | 'perf' | 'infra';
  hours: number;
  date: Date;
  tags?: string;
  project?: string; 
  externalId?: string; 
  userId?: string; 
}

const ActivitySchema: Schema = new Schema({
  title: { type: String, required: true },
  type: { 
    type: String, 
    required: true,
    enum: ['ui', 'logic', 'backend', 'perf', 'infra'] 
  },
  hours: { type: Number, required: true },
  date: { type: Date, default: Date.now },
  tags: { type: String },
  project: { type: String },
  externalId: { type: String, unique: true, sparse: true },
  userId: { type: String, index: true }
});

export default mongoose.models.Activity || mongoose.model<IActivity>('Activity', ActivitySchema);
