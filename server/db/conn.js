const mongoose = require("mongoose");
require("dotenv").config();

async function main() {
  const uri = process.env.MONGODB_URI;
  await mongoose.connect(uri);
  console.log("Conectado ao MongoDB!");
}

main().catch((err) => console.log(err));

module.exports = mongoose;
