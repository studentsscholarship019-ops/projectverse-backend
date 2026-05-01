const express = require("express");
const Razorpay = require("razorpay");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// const razorpay = new Razorpay({
//   key_id: process.env.RAZORPAY_KEY_ID,
//   key_secret: process.env.RAZORPAY_KEY_SECRET
// });

app.get("/", (req, res) => {
  res.send("ProjectVerse Backend Running");
});

// app.post("/create-order", async (req, res) => {
//   try {
//     const { amount } = req.body;

//     const options = {
//       amount: amount * 100,
//       currency: "INR"
//     };

//     const order = await razorpay.orders.create(options);

//     res.json(order);

//   } catch (error) {
//     console.log(error);
//     res.status(500).json({
//       error: "Failed to create order"
//     });
//   }
// });

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
