const cors = require('cors');
const express = require("express");
const app = express();
const PORT = 5000;

app.use(cors({
  origin: ['http://localhost:5500', 'http://127.0.0.1:5500'] // ✅ use http
}));

app.use(express.json())

app.get("/", (req, res) => {
  res.send("Hello World from Express");
});

app.get("/about", (req, res) => {
  res.send("This is the about page");
});

const products = [
  { id: 1, name: "Product 1", price: 100 },
  { id: 2, name: "Product 2", price: 200 },
  { id: 3, name: "Product 3", price: 300 },
  { id: 4, name: "Product 4", price: 400 },
];

app.get("/products", (req, res) => {
  res.json(products);
});

app.get("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const requestedProduct = products.find(product => product.id === id);

  if (requestedProduct) {
    res.json(requestedProduct);
  } else {
    res.status(404).send("Product not found");
  }
});

app.get("/message", (req, res) => {
  res.json({ message: "Hello from back-End! 😀" }); 
});

//for form Post route 

app.post('/message', (req,res)=>{
   const {name, message}= req.body
   
   console.log('New Message: ', name, message)
   res.json({message: `Thank you for message ${name}`})
})

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost: ${PORT}`);
});