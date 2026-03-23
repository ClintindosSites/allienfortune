const express = require("express");
const router = express.Router();

const { spinControlled } = require("../services/slotEngine");

let balance = 100; // saldo inicial

router.post("/play", (req, res) => {
  const bet = req.body.bet;

  // Verifica saldo
  if (bet > balance) {
    return res.json({
      error: "Saldo insuficiente",
      balance,
    });
  }

  // Desconta aposta
  balance -= bet;

  // Giro controlado por RTP
  const { reels, win } = spinControlled(bet);

  // Soma prêmio
  balance += win;

  res.json({
    result: reels,
    win,
    balance,
  });
});

module.exports = router;
