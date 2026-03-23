// Símbolos com probabilidade (weight) e multiplicador de prêmio
const symbols = [
  { symbol: "alien", weight: 40, payout: 2 },
  { symbol: "ufo", weight: 30, payout: 3 },
  { symbol: "star", weight: 15, payout: 5 },
  { symbol: "diamond", weight: 10, payout: 10 },
  { symbol: "seven", weight: 5, payout: 25 },
];

// Controle da casa (RTP)
let totalBets = 0;
let totalWins = 0;
const RTP_TARGET = 0.9; // 90%

// Escolher símbolo baseado no peso
function getRandomSymbol() {
  const totalWeight = symbols.reduce((sum, s) => sum + s.weight, 0);
  let random = Math.random() * totalWeight;

  for (const s of symbols) {
    if (random < s.weight) {
      return s.symbol;
    }
    random -= s.weight;
  }

  return symbols[0].symbol;
}

// Giro aleatório normal
function randomSpin() {
  return [getRandomSymbol(), getRandomSymbol(), getRandomSymbol()];
}

// Forçar vitória (3 iguais)
function forceWin() {
  const s = symbols[Math.floor(Math.random() * symbols.length)];
  return [s.symbol, s.symbol, s.symbol];
}

// Forçar derrota (garante que não tenha iguais)
function forceLose() {
  let a = getRandomSymbol();
  let b = getRandomSymbol();
  let c = getRandomSymbol();

  // evita 3 iguais
  while (a === b && b === c) {
    c = getRandomSymbol();
  }

  return [a, b, c];
}

// Calcular prêmio
function calculateWin(reels, bet) {
  const [a, b, c] = reels;

  // Só ganha se 3 iguais
  if (a === b && b === c) {
    const symbolData = symbols.find((s) => s.symbol === a);
    return bet * symbolData.payout;
  }

  return 0;
}

// Calcular RTP atual
function getRTP() {
  if (totalBets === 0) return 0;
  return totalWins / totalBets;
}

// Spin controlado por RTP
function spinControlled(bet) {
  const rtp = getRTP();
  let reels;

  // Jogadores ganhando demais → força derrota
  if (rtp > RTP_TARGET + 0.05) {
    reels = forceLose();
  }
  // Jogadores perdendo demais → chance de vitória
  else if (rtp < RTP_TARGET - 0.05) {
    if (Math.random() < 0.3) {
      reels = forceWin();
    } else {
      reels = randomSpin();
    }
  }
  // Normal
  else {
    reels = randomSpin();
  }

  const win = calculateWin(reels, bet);

  totalBets += bet;
  totalWins += win;

  return { reels, win };
}

module.exports = {
  spinControlled,
};
