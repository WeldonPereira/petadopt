require("dotenv").config();
const express = require("express");
const cors = require("cors");
const conn = require("./db/conn");

const PetRoutes = require("./routes/PetRoutes");

const app = express();

app.use(express.json());

app.use(cors({ credentials: true, origin: "http://localhost:5173" }));

app.use(express.static("public"));

app.get("/", (req, res) => {
  res.json({ message: "API PetAdopt rodando!" });
});

app.use("/pets", PetRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
