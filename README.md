# Express-and-NodeJS

🚀 Node.js + Express.js Project
📖 Overview
This project demonstrates a simple Node.js + Express.js backend with routes for messages, products, and basic pages. It also includes a frontend example that interacts with the backend using .


- Clone the repository:
git clone https://github.com/your-username/your-repo.git
cd your-repo

- Install dependencies:
npm install

- Start the server:
node server.js


- Or use nodemon for auto-restart:
npx nodemon server.js


🖥️ Backend (Express.js)Server Setup

const cors = require('cors');

const express = require("express");
const app = express();
const PORT = 5000;

app.use(cors({
  origin: ["http://localhost:5500", "http://127.0.0.1:5500"]
}));
app.use(express.json());

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
Routes- GET / → Returns "Hello World from Express"
- GET /about → Returns "This is the about page"
- GET /products → Returns a list of products in JSON
- GET /products/:id → Returns a single product by ID
- POST /message → Accepts { name, message } and responds with a thank-you message
