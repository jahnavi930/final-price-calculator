import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import "../App.css";

function App() {
  const [notebooks, setNotebooks] = useState(0);
  const [pens, setPens] = useState(0);
  const [backpacks, setBackpacks] = useState(0);

  const [orderSummary, setOrderSummary] = useState(null);

  const NOTEBOOK_PRICE = 120;
  const PEN_PRICE = 30;
  const BACKPACK_PRICE = 300;

  const calculateOrder = async () => {
    const subtotal =
      notebooks * NOTEBOOK_PRICE +
      pens * PEN_PRICE +
      backpacks * BACKPACK_PRICE;

    const discountApplied = subtotal > 500;
    const discountAmount = discountApplied ? subtotal * 0.1 : 0;
    const totalAfterDiscount = subtotal - discountAmount;

    const taxAmount = totalAfterDiscount * 0.18;
    const finalTotal = totalAfterDiscount + taxAmount;

    const order = {
      notebooks,
      pens,
      backpacks,
      subtotal,
      discountApplied,
      discountAmount,
      totalAfterDiscount,
      taxAmount,
      finalTotal,
    };

    try {
      const res = await axios.post("http://localhost:5000/order", order);
      setOrderSummary(res.data.order);
    } catch (err) {
      console.error("Error:", err);
      alert("Backend not connected!");
    }
  };

  return (
    <div className="container">

      <motion.h1
        className="title"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        🛒 Final Price Calculator
      </motion.h1>

      <motion.div
        className="card"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <div className="input-row">
          <label>Notebooks (₹120):</label>
          <input
            type="number"
            min="0"
            value={notebooks}
            onChange={(e) => setNotebooks(Number(e.target.value))}
          />
        </div>

        <div className="input-row">
          <label>Pens (₹30):</label>
          <input
            type="number"
            min="0"
            value={pens}
            onChange={(e) => setPens(Number(e.target.value))}
          />
        </div>

        <div className="input-row">
          <label>Backpacks (₹300):</label>
          <input
            type="number"
            min="0"
            value={backpacks}
            onChange={(e) => setBackpacks(Number(e.target.value))}
          />
        </div>

        <button className="btn" onClick={calculateOrder}>
          Calculate Price
        </button>
      </motion.div>

      {orderSummary?.discountApplied && (
        <motion.div
          className="coupon-banner"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          🎉 You unlocked <b>SAVE10 Coupon</b> (10% OFF)!
        </motion.div>
      )}

      {orderSummary && (
        <motion.div
          className="summary"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <h2>Order Summary</h2>

<p>Total Cost (Before Discount): ₹{orderSummary.subtotal}</p>

          {orderSummary.discountApplied && (
            <p className="discount">
              Discount (10%): -₹{orderSummary.discountAmount}
            </p>
          )}

          <p>Total After Discount: ₹{orderSummary.totalAfterDiscount}</p>

          <p>GST (18%): ₹{orderSummary.taxAmount}</p>

          <h3>Final Total: ₹{orderSummary.finalTotal}</h3>
        </motion.div>
      )}
    </div>
  );
}

export default App;
