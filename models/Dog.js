import mongoose from 'mongoose';

const dogSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  status: { type: String, enum: ['available', 'adopted'], default: 'available' },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  adopter: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  adoptionMessage: { type: String }
}, { timestamps: true });

export default mongoose.model('Dog', dogSchema);
