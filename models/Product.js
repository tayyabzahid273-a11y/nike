const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      maxlength: [120, 'Name cannot exceed 120 characters']
    },
    // Price whole rupees (integer) mein — floating point errors se bachne ke liye
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
      validate: { validator: Number.isInteger, message: 'Price must be an integer' }
    },
    imageUrl: {
      type: String,
      required: [true, 'Image URL is required'],
      trim: true,
      match: [/^https?:\/\/.+/i, 'Please provide a valid URL']
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxlength: [2000, 'Description cannot exceed 2000 characters']
    },
    category: { type: String, trim: true, default: 'General' },
    stock: { type: Number, default: 0, min: 0 },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    isActive: { type: Boolean, default: true }
  },
  {
    timestamps: true,
    versionKey: false // __v field ki zaroorat nahi
  }
);

/*
 * INDEXES — cursor pagination ke liye har sort order ka compound index.
 * Is se MongoDB ko kabhi bhi in-memory sort ya poori collection scan nahi karni padti.
 */
// Newest first
ProductSchema.index({ isActive: 1, createdAt: -1, _id: -1 });
ProductSchema.index({ isActive: 1, category: 1, createdAt: -1, _id: -1 });
// Price low→high / high→low (same index dono directions mein kaam karta hai)
ProductSchema.index({ isActive: 1, price: 1, _id: 1 });
ProductSchema.index({ isActive: 1, category: 1, price: 1, _id: 1 });
// Full-text search
ProductSchema.index({ name: 'text', description: 'text' }, { weights: { name: 5, description: 1 } });

module.exports = mongoose.models.Product || mongoose.model('Product', ProductSchema);
