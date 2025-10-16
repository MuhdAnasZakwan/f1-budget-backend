const { Schema, model } = require("mongoose");

const driverSchema = new Schema({
  name: {type: String, required: true},
  nationality: {type: String, required: true},
  age: {type: Number, required: true},
  team: {type: Schema.Types.ObjectId, ref: "Team", required: true},
  salary: {type: Number, required: true},
  totalPoints: {type: Number, default: 0},
  driverImage: {type: String, required: true}
})

const Driver = model("Driver", driverSchema);
module.exports = Driver;