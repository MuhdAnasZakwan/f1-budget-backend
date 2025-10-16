const { Schema, model } = require("mongoose");

const teamSchema = new Schema({
  name: { type: String, required: true },
  principal: { type: String, required: true },
  country: { type: String, required: true },
  budgetCap: { type: Number, default: 135000000 },
  balance: { type: Number, default: 135000000 },
  championships: { type: Number, default: 0 },
  teamLogo: { type: String, required: true },
  teamCar: { type: String, required: true },
})

const Team = model("Team", teamSchema);
module.exports = Team;