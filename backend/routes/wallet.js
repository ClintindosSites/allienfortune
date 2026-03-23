const express = require("express");
const router = express.Router();

let balance = 100; // mesmo saldo usado no play (depois vai para banco)

// Depositar dinheiro
router.post("/deposit", (req, res) => {
  const amount = req.body.amount;

  if (amount <= 0) {
    return res.json({ error: "Valor inválido" });
  }

  balance += amount;

  res.json({
    message: "Depósito realizado",
    balance,
  });
});

// Ver saldo
router.get("/balance", (req, res) => {
  res.json({ balance });
});

module.exports = router;
