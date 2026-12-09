import mongoose from 'mongoose';

const expenseSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  amount: { type: Number, required: true, min: 0 },
  category: { type: String, required: true },
  ExpDate: { type: Date, required: true },
  PtyMet: { type: String, required: true },
  ExpDesc: { type: String, default: '' }
}, { timestamps: true });

export default mongoose.model('Expense', expenseSchema);
