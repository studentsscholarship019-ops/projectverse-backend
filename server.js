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


/*

HOME ROUTE

*/

app.get("/", (req, res) => {
  res.send("ProjectVerse Backend Running");
});


/*

PROJECT DATA

*/

let projects = [

  {
    id: 1,
    title: "AI Resume Analyzer",
    price: 799,
    category: "AI",
    description: "Resume analysis project using NLP",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995",
    file: "ai-resume-analyzer.zip"
  },

  {
    id: 2,
    title: "E-commerce Web App",
    price: 999,
    category: "Web",
    description: "Full stack ecommerce application",
    image: "https://images.unsplash.com/photo-1556740749-887f6717d7e4",
    file: "ecommerce-webapp.zip"
  },

  {
    id: 3,
    title: "Smart Home IoT",
    price: 1299,
    category: "IoT",
    description: "IoT automation project",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
    file: "smart-home-iot.zip"
  }

];


/*

GET ALL PROJECTS

*/

app.get("/projects", (req, res) => {

  res.json(projects);

});


/*

ADD NEW PROJECT

*/

app.post("/projects", (req, res) => {

  const newProject = {

    id: Date.now(),

    title: req.body.title,

    price: req.body.price,

    category: req.body.category,

    description: req.body.description,

    image: req.body.image,

    file: req.body.file

  };

  projects.push(newProject);

  res.json({
    message: "Project added successfully",
    project: newProject
  });

});


/*

DELETE PROJECT

*/

app.delete("/projects/:id", (req, res) => {

  const id = Number(req.params.id);

  projects = projects.filter(p => p.id !== id);

  res.json({
    message: "Project deleted"
  });

});


/*

DOWNLOAD PROJECT FILE

*/

app.get("/download/:file", (req, res) => {

  const file = req.params.file;

  const path = __dirname + "/downloads/" + file;

  res.download(path);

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


/*

SERVER

*/

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
