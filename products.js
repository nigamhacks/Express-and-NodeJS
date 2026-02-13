const express = require('express')

const router = express.Router()


router.get("/", (req, res) => {
  res.json(products);
});


router.get('/special', (req,res)=>{
    const specialProducts= {
        name: 'Coding is Good course',
        price: 50
    }
    res.json(specialProducts)
})

router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const requestedProduct = products.find(product => product.id === id);

  if (requestedProduct) {
    res.json(requestedProduct);
  } else {
    res.status(404).send("Product not found");
  }
});


const products = [
  { id: 1, name: "Product 1", price: 100 },
  { id: 2, name: "Product 2", price: 200 },
  { id: 3, name: "Product 3", price: 300 },
  { id: 4, name: "Product 4", price: 400 },
];

module.exports= router