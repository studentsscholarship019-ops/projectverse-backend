const express = require("express");
const Razorpay = require("razorpay");
const cors = require("cors");

require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

/*

UNCOMMENT LATER WHEN ADDING RAZORPAY

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

*/

app.get("/", (req, res) => {
  res.send("ProjectVerse Backend Running");
});


/*

PROJECT API

*/

app.get("/projects", (req, res) => {

  const projects = [

    {
      id: 1,
      title: "AI Resume Analyzer",
      price: 799,
      category: "AI",
      description: "Resume analysis project using NLP",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995"
    },

    {
      id: 2,
      title: "E-commerce Web App",
      price: 999,
      category: "Web",
      description: "Full stack ecommerce application",
      image: "https://images.unsplash.com/photo-1556740749-887f6717d7e4"
    },

    {
      id: 3,
      title: "Smart Home IoT",
      price: 1299,
      category: "IoT",
      description: "IoT automation project",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475"
    }

  ];

  res.json(projects);

});


/*

UNCOMMENT LATER WHEN ADDING PAYMENTS

app.post("/create-order", async (req, res) => {

  try {

    const { amount } = req.body;

    const options = {
      amount: amount * 100,
      currency: "INR"
    };

    const order = await razorpay.orders.create(options);

    res.json(order);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: "Failed to create order"
    });

  }

});

*/


app.listen(5000, () => {
  console.log("Server running on port 5000");
});
