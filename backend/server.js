// server.js (CommonJS style)
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());

// Indian currency denominations
const denominations = [2000, 500, 200, 100, 50, 20, 10, 5, 2, 1];

function generateChallenge() {
  const budget = Math.floor(Math.random() * 400) + 50; 
  const items = [
    { name: "Pen", price: 12 },
    { name: "Notebook", price: 45 },
    { name: "Chocolate", price: 30 },
    { name: "Juice", price: 25 },
    { name: "Toy Car", price: 99 },
    { name: "Soap", price: 28 },
    { name: "Mango", price: 40 },
    { name: "Chips", price: 20 },
  ];
  return { budget, items };
}

function minCurrency(total) {
  let result = {};
  let remaining = total;

  for (let note of denominations) {
    if (remaining >= note) {
      let count = Math.floor(remaining / note);
      remaining -= count * note;
      result[note] = count;
    }
  }
  return result;
}

app.get("/challenge", (req, res) => {
  res.json(generateChallenge());
});

app.get("/makechange/:amount", (req, res) => {
  const amount = parseInt(req.params.amount);
  res.json(minCurrency(amount));
});

app.listen(PORT, () =>
  console.log(`✅ Server running on http://localhost:${PORT}`)
);
