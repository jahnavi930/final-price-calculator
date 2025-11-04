require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const Order = require("./models/Order");

mongoose
  .connect(process.env.MONGO_URI, { dbName: "order" })
  .then(() => console.log(" MongoDB Atlas Connected"))
  .catch((err) => console.log(" MongoDB Error:", err.message));


app.get("/", (req, res) => {
  res.send(" Server is running and connected to MongoDB!");
});


app.post("/order", async (req, res) => {
  try {
    const { notebooks, pens, backpacks } = req.body;

    const NOTEBOOK_PRICE = 120;
    const PEN_PRICE = 30;
    const BACKPACK_PRICE = 300;

    const subtotal =
      notebooks * NOTEBOOK_PRICE +
      pens * PEN_PRICE +
      backpacks * BACKPACK_PRICE;

    let discountApplied = false;
    let discountAmount = 0;

    if (subtotal > 500) {
      discountApplied = true;
      discountAmount = subtotal * 0.1; 
    }

    const totalAfterDiscount = subtotal - discountAmount;

    const taxAmount = totalAfterDiscount * 0.18;

    const finalTotal = totalAfterDiscount + taxAmount;

    const newOrder = await Order.create({
      notebooks,
      pens,
      backpacks,
      subtotal,
      discountApplied,
      discountAmount,
      totalAfterDiscount,
      taxAmount,
      finalTotal
    });

    res.json({ success: true, order: newOrder });

  } catch (err) {
    res.json({ success: false, error: err.message });
  }
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
