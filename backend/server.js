const express = require("express");
const cors = require("cors");

const gameRoutes = require("./routes/game");

const app = express();
const walletRoutes = require("./routes/wallet");
app.use("/", walletRoutes);
app.use(cors());
app.use(express.json());

app.use("/", gameRoutes);

app.listen(3001, () => {
  console.log("Servidor rodando na porta 3001");
});
