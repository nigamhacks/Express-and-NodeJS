const cors = require('cors');
const express = require("express");
const productsRouter = require('./products');
const app = express();

const PORT = 5000;

// Middleware
app.use(cors({
  origin: ['http://localhost:5500', 'http://127.0.0.1:5500']
}));
app.use(express.json()); // ✅ Move this before routes

// Routes
app.use('/products', productsRouter);

app.get("/", (req, res) => {
  res.send("Hello World from Express");
});

app.get("/about", (req, res) => {
  res.send("This is the about page");
});

app.get("/message", (req, res) => {
  res.json({ message: "Hello from back-End! 😀" });
});

app.post('/message', (req, res) => {
  const { name, message } = req.body;
  console.log('New Message:', name, message);
  res.json({ message: `Thank you for your message, ${name}` });
});

// Server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});