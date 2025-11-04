const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  notebooks: Number,
  pens: Number,
  backpacks: Number,
  subtotal: Number,
  discountApplied: Boolean,
  discountAmount: Number,
  totalAfterDiscount: Number,
  taxAmount: Number,
  finalTotal: Number,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Order", orderSchema);
