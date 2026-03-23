const { spin, calculateWin } = require("../services/slotEngine");

let balance = 1000;

function play(req, res) {
  const bet = req.body.bet;

  if (bet > balance) {
    return res.status(400).json({
      error: "Saldo insuficiente",
    });
  }

  const result = spin();
  const win = calculateWin(result, bet);

  balance = balance - bet + win;

  res.json({
    result,
    win,
    balance,
  });
}

module.exports = { play };
