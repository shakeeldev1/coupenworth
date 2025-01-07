import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String },
    storeIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Store' }], // Reference to Store
    status: { type: String, enum: ['Active', 'Inactive'], default: 'Active' },
  });
  
export default mongoose.model('Category', categorySchema);
