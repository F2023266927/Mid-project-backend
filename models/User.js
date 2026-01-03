const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['Admin', 'Project Manager', 'Developer'], default: 'Developer' },
}, { timestamps: true });

// ✅ Fix OverwriteModelError
module.exports = mongoose.models.User || mongoose.model('User', userSchema);
