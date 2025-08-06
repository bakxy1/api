const express = require('express');
const app = express();
const port = 4000;

// In-memory data
const products = [
  { id: 1, name: 'Laptop', description: 'A powerful laptop for all your needs.' },
  { id: 2, name: 'Keyboard', description: 'A mechanical keyboard with RGB lighting.' },
  { id: 3, name: 'Mouse', description: 'A high-precision gaming mouse.' },
  { id: 4, name: 'Monitor', description: 'A 4K monitor with a high refresh rate.' },
  { id: 5, name: 'Webcam', description: 'A 1080p webcam with a built-in microphone.' },
];

const reviews = {
  1: [
    { id: 1, productId: 1, review: 'This is a great laptop!' },
    { id: 2, productId: 1, review: 'I love the performance.' },
    { id: 3, productId: 1, review: 'The battery life is amazing.' },
  ],
  2: [
    { id: 1, productId: 2, review: 'I love the sound of this keyboard.' },
    { id: 2, productId: 2, review: 'The RGB lighting is beautiful.' },
    { id: 3, productId: 2, review: 'Very satisfying to type on.' },
  ],
  3: [
    { id: 1, productId: 3, review: 'This mouse is so precise.' },
    { id: 2, productId: 3, review: 'The ergonomics are great for long gaming sessions.' },
    { id: 3, productId: 3, review: 'I wish it had more buttons.' },
  ],
  4: [
    { id: 1, productId: 4, review: 'The colors are so vibrant.' },
    { id: 2, productId: 4, review: 'The high refresh rate is a game-changer.' },
    { id: 3, productId: 4, review: 'Perfect for gaming and productivity.' },
  ],
  5: [
    { id: 1, productId: 5, review: 'The video quality is excellent.' },
    { id: 2, productId: 5, review: 'The microphone is surprisingly good.' },
    { id: 3, productId: 5, review: 'Easy to set up and use.' },
  ],
};

app.use(express.json());

app.get('/products', (req, res) => {
  res.json(products);
});

app.get('/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).send('Product not found.');
  res.json(product);
});

app.get('/products/:id/reviews', (req, res) => {
  const productReviews = reviews[req.params.id];
  if (!productReviews) return res.status(404).send('Product not found.');
  res.json(productReviews);
});

app.post('/products/:id/reviews', (req, res) => {
  const productId = parseInt(req.params.id);
  const productReviews = reviews[productId];
  if (!productReviews) return res.status(404).send('Product not found.');

  const newReview = {
    id: productReviews.length + 1,
    productId: productId,
    review: req.body.review,
  };
  productReviews.push(newReview);
  res.status(201).json(newReview);
});

app.listen(port, () => {
  console.log(`API listening at http://localhost:${port}`);
});